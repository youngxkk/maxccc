import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';

const read = path => readFileSync('dist/' + path, 'utf8');
const home = read('index.html');
const languages = [...home.matchAll(/hreflang="(?!x-default)[^"]+" href="https:\/\/maxc\.cc\/([^"]*)"/g)];
assert.ok(languages.length);
let maxBytes = 0;
for (const [, prefix] of languages) {
  const html = read(prefix + 'index.html');
  const size = gzipSync(html).length;
  maxBytes = Math.max(maxBytes, size);
  // Allow room for copy changes, but catch a full dictionary being embedded again.
  assert.ok(size < 20 * 1024, `Large compressed homepage: ${prefix} (${size} bytes)`);
  assert.doesNotMatch(html, /fonts\.googleapis|firebase-auth\.js|content-picker/);
  const apps = [...html.matchAll(/<article class="work [^"]*">([\s\S]*?)<\/article>/g)];
  assert.ok(apps.length >= 8, prefix);
  for (const [, app] of apps) {
    assert.match(app, /<p>[^<]+<\/p>/);
    assert.match(app, /class="tags"/);
  }
  assert.match(apps[3][1], /staryi-go-home\.webp/);
  assert.match(apps.at(-1)[1], /github\.com\/youngxkk\/NexLaunch/);
  for (const tool of ['bmi', 'multitools', 'password', 'textconvert', 'units', 'wordcount']) {
    const page = read(prefix + 'tools/' + tool + '/index.html');
    assert.doesNotMatch(page, /<script[^>]+src="https?:|fonts\.googleapis/);
    assert.match(page, /src="\/tool-shell\.js(\?v=[a-f0-9]+)?"/);
  }
}
assert.doesNotMatch(read('firebase-auth.js'), /firebase-analytics|getAnalytics/);
const shell = read('tool-shell.js');
const sandbox = {
  window: { invisilabI18n: { preference: () => null } },
  document: { documentElement: { lang: 'en', dataset: { localePage: 'true' } }, readyState: 'loading', addEventListener() {} },
  crypto: { getRandomValues(bytes) { bytes.fill(0); bytes.set([255, 0, 25, 26, 51]); } },
};
runInNewContext(shell, sandbox);
const { generatePassword, reverseText } = sandbox.window.ToolShell;
assert.equal(reverseText('A👩‍💻e\u0301好'), '好e\u0301👩‍💻A');
// Byte 255 is outside the last complete group for both alphabets.
assert.equal(generatePassword({ length: 4 }), 'azaz');
assert.equal(generatePassword({ length: 4, uppercase: true }), 'azAZ');
assert.throws(() => generatePassword({ length: -1 }), /Invalid password length/);
sandbox.crypto = globalThis.crypto;
for (const length of [6, 14, 64]) {
  assert.match(generatePassword({ length }), new RegExp('^[a-z]{' + length + '}$'));
  assert.equal(generatePassword({ length, numbers: true, uppercase: true, symbols: true }).length, length);
}
console.log(`Runtime checks passed: ${languages.length} homepages, max ${maxBytes} bytes gzipped, tool assets and password generation.`);

// Exercise the dashboard without contacting Firebase or using a real account.
const dashboard = [...read('dashboard/index.html').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .find(([, code]) => code.includes('const initializeDashboard'))?.[1];
assert.ok(dashboard, 'Missing dashboard bootstrap');
function simulateDashboard(auth) {
  const redirects = [];
  const elements = {};
  const document = {
    readyState: 'interactive',
    getElementById(id) {
      return elements[id] ??= { style: {}, addEventListener() {} };
    },
  };
  const window = {
    auth,
    invisilabI18n: { pathFor: () => '/zh-cn/' },
    location: { replace: path => redirects.push(path) },
  };
  runInNewContext(dashboard, { document, window, auth });
  return { elements, redirects };
}
assert.deepEqual(simulateDashboard(undefined).redirects, ['/zh-cn/']);
assert.deepEqual(simulateDashboard({ onAuthStateChanged: fn => fn(null) }).redirects, ['/zh-cn/']);
assert.deepEqual(simulateDashboard({ onAuthStateChanged: (_, error) => error() }).redirects, ['/zh-cn/']);
const { elements, redirects } = simulateDashboard({
  onAuthStateChanged: fn => fn({ displayName: 'Test', email: 'test@example.com' }),
});
assert.equal(elements['user-name'].textContent, 'Test');
assert.equal(elements['dashboard-content'].style.display, 'block');
assert.deepEqual(redirects, []);
console.log('Dashboard simulation passed: missing SDK, signed out, auth error and signed in.');
