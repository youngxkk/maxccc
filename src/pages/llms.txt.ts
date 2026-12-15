import type { APIRoute } from 'astro';
import { localizedProducts } from '../i18n/product-seo';
import { locales } from '../i18n/site';

// Supplemental discovery index. Canonical HTML remains the source of truth.
const english = localizedProducts('en');
export const GET: APIRoute = () => new Response(`# invisilab

> Independent apps for Mac, iPhone and iPad by invisilab. Built by someone who spent more than a decade designing experiences at leading internet companies, now working independently. Every app is clean and native: no ads, no third-party advertising or analytics SDKs, and no account that collects personal information. Official product pages and App Store listings, available in ${locales.length} languages.

## Products
${Object.entries(english).map(([slug, product]) => `- [${product.name}](https://maxc.cc/${slug}/): ${product.description} ${'downloadUrl' in product && product.downloadUrl ? `GitHub: ${product.downloadUrl}` : `App Store: https://apps.apple.com/app/id${product.store}`}`).join('\n')}

## invsi official sources
- [Product facts in Markdown, all languages](https://maxc.cc/invsi/product.md)
- [Official App Store listing](https://apps.apple.com/app/id6444667120): Current pricing, availability and system requirements.

## Product directory and guides
- [All apps](https://maxc.cc/apps/)
- [Usage guides](https://maxc.cc/guides/)
- [Free browser tools](https://maxc.cc/tools/multitools/): password generator, unit converter, word counter, JSON formatter, CSS gradients, image background removal and PDF to text. Files stay in the browser.

## Localized product pages
${locales.filter(locale => locale.lang !== 'en').map(({ lang, label, prefix }) => {
  const products = localizedProducts(lang);
  return `### ${label} (${lang})\n${Object.entries(products).map(([slug, product]) => `- [${product.name}](https://maxc.cc${prefix}/${slug}/): ${product.description}`).join('\n')}`;
}).join('\n\n')}

## Site information
- [About](https://maxc.cc/about/): The person behind invisilab, and the three choices built into every app: no ads, no third-party SDKs, and no collecting your information.
- [Support](https://maxc.cc/support/): Restore purchases, refunds, subscriptions, sync and permissions for every invisilab app.
- [Creator program](https://maxc.cc/creators/): Free membership for a public review of any invisilab app.
- [Free membership](https://maxc.cc/free-membership/): Share a real post about any invisilab app, then email invisilab@gmail.com.
- [Privacy policy](https://maxc.cc/privacy-policy/)
- [Terms of use](https://maxc.cc/terms-of-use/)
- [Sitemap with language alternates](https://maxc.cc/sitemap.xml)
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
