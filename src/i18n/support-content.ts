/**
 * Support page for the studio apps listed in app-roster. Purchases, refunds and sync
 * are described the same way for all of them.
 * The article HTML is rendered by the page itself and is not part of the shared dictionary.
 */
import { appRoster } from "./app-roster";

export const supportSharedContent = {
  "zh-CN": {
    support_link: "技术支持",
    support_page_title: "技术支持 | invisilab",
    support_page_desc: "星弈围棋、NexPaste、invsi、精灵壁纸和菠萝英语的支持：恢复购买、申请退款、管理订阅，以及处理同步和权限。"
  },
  "zh-TW": {
    support_link: "技術支援",
    support_page_title: "技術支援 | invisilab",
    support_page_desc: "星弈圍棋、NexPaste、invsi、精靈桌布和鳳梨英語的支援：恢復購買、申請退款、管理訂閱，以及處理同步和權限。"
  },
  en: {
    support_link: "Support",
    support_page_title: "Support | invisilab",
    support_page_desc: "Support for StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English: restore a purchase, request a refund, manage a subscription, or fix sync and permissions."
  }
} as const;

export const supportHtml = {
  "zh-CN": `<p class="support-kicker">invisilab</p>
<h1>需要帮助？</h1>
<p class="support-lede">星弈围棋、NexPaste、invsi、精灵壁纸和菠萝英语，都从这里找支持。付过钱还锁着、又被扣了一笔，或换了设备找不到内容，先点下面对应的一项。</p>
${appRoster["zh-CN"]}
<p class="support-jump-label">先看这个</p>
<nav class="support-jumps" aria-label="先看这个">
  <a href="#restore"><span>付过钱，功能还锁着</span>恢复购买</a>
  <a href="#billing"><span>又扣了一笔钱</span>订阅与扣费</a>
  <a href="#sync"><span>换设备后内容没了</span>同步与权限</a>
  <a href="#refund"><span>想把钱退回来</span>申请退款</a>
</nav>
<aside class="support-warn">
  <strong>invsi 的用户：先不要删除 App</strong>
  <p>invsi 的密码无法找回，这把锁只在当前设备上。删掉 App 可能连里面保存的内容一起删掉。拿不准的时候先写信，先不要删除。</p>
</aside>
<a class="support-mail" href="mailto:invisilab@gmail.com">
  <span class="support-mail-label">写信给我们</span>
  <strong>invisilab@gmail.com</strong>
  <span class="support-mail-note">请写上 App 名称、设备（iPhone、iPad 或 Mac）和系统版本，以及你期望的结果和实际发生的事。截图很有帮助。请不要在邮件里写密码。</span>
</a>
<section id="restore">
  <h2>恢复购买</h2>
  <p>在 App Store 完成的购买，跟付款时的 Apple 账号走，不跟某一台设备走。换设备或重装 App 之后，通常可以恢复。</p>
  <ol>
    <li>在正在使用的设备上打开 App Store，确认登录的是当时付款的 Apple 账号。可以在系统设置里点你的名字查看。</li>
    <li>打开这个 App，在购买、会员或设置页面寻找「恢复购买」并点一下。有的 App 会在同一个 Apple 账号下自动恢复，不一定有这个按钮。</li>
    <li>如果仍然锁着，多半是当前账号和付款账号不是同一个。换回付款时的 Apple 账号再试一次。</li>
    <li>删掉 App 不会取消已经买下的项目。重新安装后，用同一个 Apple 账号恢复即可。如果是 invsi，删除前先看页面上方的提醒：密码和里面的内容可能一起消失。</li>
  </ol>
  <p>我们看不到你的付款方式和账单。恢复失败时，把 App 名称和屏幕上的提示发给我们。</p>
</section>
<section id="billing">
  <h2>订阅与扣费</h2>
  <p>如果这个 App 提供自动续期订阅，Apple 会在当前周期结束前扣下一次的费用，除非你提前取消。一次性购买不会按周期重复扣款。</p>
  <ol>
    <li>查看或取消订阅：打开 <a href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener noreferrer">订阅页面</a>。在 iPhone 或 iPad 上，也可以打开「设置」，点顶部你的名字，再点「订阅」。</li>
    <li>取消之后，当前这段已付费的时间通常还可以用到结束，只是不会再续费。</li>
    <li>银行或支付方式上的扣款一般显示为 Apple，收据邮件也来自 Apple，而不是 invisilab。</li>
  </ol>
  <p>免费试用如果没有在结束前取消，会自动变成付费。价格和周期在你确认购买之前，写在 App 的购买页面上。</p>
  <p>认不出某一笔扣款时，在订阅列表里按 App 名称查看，或把 Apple 收据上的日期和金额发给我们。</p>
</section>
<section id="sync">
  <h2>同步与权限</h2>
  <p><strong>invsi：</strong>密码无法找回。删除 App 可能连内容一起删除。星弈围棋、NexPaste、精灵壁纸和菠萝英语没有这把锁。</p>
  <p>有些 App 可以通过你自己的 iCloud，把内容同步到登录了同一个 Apple 账号的设备。invisilab 没有另外一套需要注册的账号。不是每个 App 都有同步；没有这项功能时，内容只留在原来的设备上。</p>
  <ol>
    <li>两台设备都登录同一个 Apple 账号，并且都已登录 iCloud。</li>
    <li>在 App 里打开同步。刚打开时，内容出现可能需要几分钟。</li>
    <li>还是没有：检查网络，关闭同步再打开，并确认没有登录成另一个 Apple 账号。</li>
  </ol>
  <p>没有打开同步、也没有备份时，内容只在那一台设备上。删除 App 或换掉设备，这些内容可能无法找回。</p>
  <p>相机、照片、面容识别、通知不可用时，打开系统「设置」，找到这个 App，打开需要的权限，然后完全退出并重新打开它。</p>
  <p>如果某个 App 写明密码无法找回，这把锁只在设备本地。删除 App 可能会同时删除里面保存的内容。拿不准的时候先写信问我们，先不要删除。</p>
</section>
<section id="refund">
  <h2>申请退款</h2>
  <p>所有费用都由 Apple 收取，退款也由 Apple 决定。invisilab 不能直接把钱退回到你的银行卡或支付方式。</p>
  <ol>
    <li>打开 <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>，用付款的 Apple 账号登录。</li>
    <li>找到对应的 App，以及那一笔购买或续订，提交退款申请。</li>
    <li>你也可以联系 Apple 支持。是否退款、退多少，由 Apple 按其规则处理。</li>
  </ol>
  <p>退款完成后，对应的付费功能通常会关闭。如果你还想继续使用，只是觉得扣错了，可以先写信给我们，一起确认是不是恢复购买或账号的问题。</p>
</section>
<section id="faq">
  <h2>常见问题</h2>
  <div class="support-faq">
    <details>
      <summary>我付过钱，功能还是锁着。</summary>
      <p>先确认 App Store 登录的是付款时的 Apple 账号，再在 App 里点「恢复购买」。换过手机或重装过，也是这一步。仍然不行，把提示截图发给我们。</p>
    </details>
    <details>
      <summary>为什么又扣了一笔钱？</summary>
      <p>自动续期订阅会按周期续费。到订阅列表里查看下次续订日期，不需要就取消。已经扣掉的费用，请向 Apple 申请退款。一次性购买不会因此重复扣款。</p>
    </details>
    <details>
      <summary>我换了一台新设备。</summary>
      <p>用原来的 Apple 账号登录 App Store，安装 App 后再恢复购买。如果这个 App 支持同步，并且旧设备上曾经打开过，内容会在同一个账号下出现。没有开过同步的内容，还在旧设备上。</p>
    </details>
    <details>
      <summary>你们能直接帮我退款吗？</summary>
      <p>不能。付款由 Apple 处理，我们也看不到你的支付方式。请到 reportaproblem.apple.com 用付款的 Apple 账号提交申请。</p>
    </details>
    <details>
      <summary>这个页面负责哪些产品？</summary>
      <p>这个页面负责星弈围棋、NexPaste、invsi、精灵壁纸和菠萝英语。网站上的在线工具如果遇到问题，也可以发到同一个邮箱。写信时请告诉我们是哪一个 App。</p>
    </details>
    <details>
      <summary>数据没有同步到另一台设备。</summary>
      <p>确认两台设备是同一个 Apple 账号，App 里的同步已经打开，然后稍等几分钟。如果这个 App 本身没有同步，内容不会自动换到新设备。</p>
    </details>
    <details>
      <summary>孩子的设备上付不了款，或找不到已经买的内容。</summary>
      <p>购买可能记在家长的 Apple 账号上，付款时也需要家长同意。请用实际完成付款的那个账号打开 App，再恢复购买。</p>
    </details>
  </div>
</section>
<section class="support-again" id="contact">
  <h2>还没解决？</h2>
  <p>把 App 名称、系统版本，以及具体发生了什么，发到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。我们会看邮件并回复。</p>
  <p class="support-legal">购买和订阅的完整规则写在<a href="/terms-of-use/">使用条款</a>里。个人信息如何处理，见<a href="/privacy-policy/">隐私政策</a>。</p>
</section>`,
  "zh-TW": `<p class="support-kicker">invisilab</p>
<h1>需要協助？</h1>
<p class="support-lede">星弈圍棋、NexPaste、invsi、精靈桌布和鳳梨英語，都從這裡找支援。不管你用的是哪一個，購買、恢復、退款、同步或權限上的問題，都可以先按下面的步驟處理。</p>
${appRoster["zh-TW"]}
<a class="support-mail" href="mailto:invisilab@gmail.com">
  <span class="support-mail-label">寫信給我們</span>
  <strong>invisilab@gmail.com</strong>
  <span class="support-mail-note">請寫上 App 名稱、裝置（iPhone、iPad 或 Mac）和系統版本，以及你期望的結果和實際發生的事。截圖很有幫助。請不要在郵件裡寫密碼。</span>
</a>
<nav class="support-jumps">
  <a href="#restore">恢復購買</a>
  <a href="#refund">申請退款</a>
  <a href="#billing">訂閱與扣款</a>
  <a href="#sync">同步與權限</a>
</nav>
<section id="restore">
  <h2>恢復購買</h2>
  <p>在 App Store 完成的購買，跟付款時的 Apple 帳號走，不跟某一台裝置走。換裝置或重新安裝 App 之後，通常可以恢復。</p>
  <ol>
    <li>在正在使用的裝置上打開 App Store，確認登入的是當時付款的 Apple 帳號。可以在系統設定裡點你的名字查看。</li>
    <li>打開這個 App，在購買、會員或設定頁面尋找「恢復購買」並點一下。有的 App 會在同一個 Apple 帳號下自動恢復，不一定有這個按鈕。</li>
    <li>如果仍然鎖著，多半是目前帳號和付款帳號不是同一個。換回付款時的 Apple 帳號再試一次。</li>
    <li>刪掉 App 不會取消已經買下的項目。重新安裝後，用同一個 Apple 帳號恢復即可。</li>
  </ol>
  <p>我們看不到你的付款方式和帳單。恢復失敗時，把 App 名稱和畫面上的提示發給我們。</p>
</section>
<section id="refund">
  <h2>申請退款</h2>
  <p>所有費用都由 Apple 收取，退款也由 Apple 決定。invisilab 不能直接把錢退回到你的銀行卡或付款方式。</p>
  <ol>
    <li>打開 <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>，用付款的 Apple 帳號登入。</li>
    <li>找到對應的 App，以及那一筆購買或續訂，提交退款申請。</li>
    <li>你也可以聯絡 Apple 支援。是否退款、退多少，由 Apple 按其規則處理。</li>
  </ol>
  <p>退款完成後，對應的付費功能通常會關閉。如果你還想繼續使用，只是覺得扣錯了，可以先寫信給我們，一起確認是不是恢復購買或帳號的問題。</p>
</section>
<section id="billing">
  <h2>訂閱與扣款</h2>
  <p>如果這個 App 提供自動續訂，Apple 會在目前週期結束前扣下一次的費用，除非你提前取消。一次性購買不會按週期重複扣款。</p>
  <ol>
    <li>查看或取消訂閱：打開 <a href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener noreferrer">訂閱頁面</a>。在 iPhone 或 iPad 上，也可以打開「設定」，點頂部你的名字，再點「訂閱」。</li>
    <li>取消之後，目前這段已付費的時間通常還可以用到結束，只是不會再續訂。</li>
    <li>銀行或付款方式上的扣款一般顯示為 Apple，收據郵件也來自 Apple，而不是 invisilab。</li>
  </ol>
  <p>免費試用如果沒有在結束前取消，會自動變成付費。價格和週期在你確認購買之前，寫在 App 的購買頁面上。</p>
  <p>認不出某一筆扣款時，在訂閱列表裡按 App 名稱查看，或把 Apple 收據上的日期和金額發給我們。</p>
</section>
<section id="sync">
  <h2>同步與權限</h2>
  <p>有些 App 可以透過你自己的 iCloud，把內容同步到登入了同一個 Apple 帳號的裝置。invisilab 沒有另外一套需要註冊的帳號。不是每個 App 都有同步；沒有這項功能時，內容只留在原來的裝置上。</p>
  <ol>
    <li>兩台裝置都登入同一個 Apple 帳號，並且都已登入 iCloud。</li>
    <li>在 App 裡打開同步。剛打開時，內容出現可能需要幾分鐘。</li>
    <li>還是沒有：檢查網路，關閉同步再打開，並確認沒有登入成另一個 Apple 帳號。</li>
  </ol>
  <p>沒有打開同步、也沒有備份時，內容只在那一台裝置上。刪除 App 或換掉裝置，這些內容可能無法找回。</p>
  <p>相機、照片、Face ID、通知無法使用時，打開系統「設定」，找到這個 App，打開需要的權限，然後完全結束並重新打開它。</p>
  <p>如果某個 App 寫明密碼無法找回，這把鎖只在裝置本地。刪除 App 可能會同時刪除裡面保存的內容。拿不準的時候先寫信問我們，先不要刪除。</p>
</section>
<section id="faq">
  <h2>常見問題</h2>
  <div class="support-faq">
    <details>
      <summary>這個頁面負責哪些產品？</summary>
      <p>這個頁面負責星弈圍棋、NexPaste、invsi、精靈桌布和鳳梨英語。網站上的線上工具如果遇到問題，也可以發到同一個信箱。寫信時請告訴我們是哪一個 App。</p>
    </details>
    <details>
      <summary>我付過錢，功能還是鎖著。</summary>
      <p>先確認 App Store 登入的是付款時的 Apple 帳號，再在 App 裡點「恢復購買」。換過手機或重新安裝過，也是這一步。仍然不行，把提示截圖發給我們。</p>
    </details>
    <details>
      <summary>我換了一台新裝置。</summary>
      <p>用原來的 Apple 帳號登入 App Store，安裝 App 後再恢復購買。如果這個 App 支援同步，並且舊裝置上曾經打開過，內容會在同一個帳號下出現。沒有開過同步的內容，還在舊裝置上。</p>
    </details>
    <details>
      <summary>為什麼又扣了一筆錢？</summary>
      <p>自動續訂會按週期續費。到訂閱列表裡查看下次續訂日期，不需要就取消。已經扣掉的費用，請向 Apple 申請退款。一次性購買不會因此重複扣款。</p>
    </details>
    <details>
      <summary>你們能直接幫我退款嗎？</summary>
      <p>不能。付款由 Apple 處理，我們也看不到你的付款方式。請到 reportaproblem.apple.com 用付款的 Apple 帳號提交申請。</p>
    </details>
    <details>
      <summary>資料沒有同步到另一台裝置。</summary>
      <p>確認兩台裝置是同一個 Apple 帳號，App 裡的同步已經打開，然後稍等幾分鐘。如果這個 App 本身沒有同步，內容不會自動換到新裝置。</p>
    </details>
    <details>
      <summary>孩子的裝置上付不了款，或找不到已經買的內容。</summary>
      <p>購買可能記在家長的 Apple 帳號上，付款時也需要家長同意。請用實際完成付款的那個帳號打開 App，再恢復購買。</p>
    </details>
  </div>
</section>
<section class="support-again" id="contact">
  <h2>還沒解決？</h2>
  <p>把 App 名稱、系統版本，以及具體發生了什麼，發到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。我們會看郵件並回覆。</p>
  <p class="support-legal">購買和訂閱的完整規則寫在<a href="/terms-of-use/">使用條款</a>裡。個人資訊如何處理，見<a href="/privacy-policy/">隱私政策</a>。</p>
</section>`,
  en: `<p class="support-kicker">invisilab</p>
<h1>Need a hand?</h1>
<p class="support-lede">StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English all use this page. Whichever one you use, start here for a purchase, a restore, a refund, sync, or a permission.</p>
${appRoster.en}
<a class="support-mail" href="mailto:invisilab@gmail.com">
  <span class="support-mail-label">Email us</span>
  <strong>invisilab@gmail.com</strong>
  <span class="support-mail-note">Include the app name, the device (iPhone, iPad, or Mac), the system version, what you expected, and what happened. A screenshot helps. Please don’t send your password.</span>
</a>
<nav class="support-jumps">
  <a href="#restore">Restore a purchase</a>
  <a href="#refund">Request a refund</a>
  <a href="#billing">Subscriptions and charges</a>
  <a href="#sync">Sync and permissions</a>
</nav>
<section id="restore">
  <h2>Restore a purchase</h2>
  <p>An App Store purchase stays with the Apple Account that paid, not with one device. After you change devices or reinstall, you can usually restore it.</p>
  <ol>
    <li>On the device you are using, open the App Store and confirm you are signed in with the Apple Account that paid. Your name at the top of Settings shows the current account.</li>
    <li>Open the app and look for Restore Purchases on the purchase, membership, or settings screen. Some apps restore automatically for the same Apple Account and do not show a button.</li>
    <li>If it is still locked, the signed-in account is probably not the one that paid. Sign in with the paying Apple Account and try again.</li>
    <li>Deleting the app does not cancel the purchase. Reinstall it and restore with the same Apple Account.</li>
  </ol>
  <p>We cannot see your payment method or receipt. If restore fails, email us the app name and the message on screen.</p>
</section>
<section id="refund">
  <h2>Request a refund</h2>
  <p>Apple charges you, and Apple decides refunds. invisilab cannot send the money back to your card or payment method.</p>
  <ol>
    <li>Open <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a> and sign in with the Apple Account that paid.</li>
    <li>Find the app and the purchase or renewal, then submit a refund request.</li>
    <li>You can also contact Apple Support. Apple decides whether to refund, and how much, under its own rules.</li>
  </ol>
  <p>After a refund, the paid feature usually turns off. If you still want to use it and the charge looks wrong, email us first so we can check whether this is a restore or an account mix-up.</p>
</section>
<section id="billing">
  <h2>Subscriptions and charges</h2>
  <p>If the app offers an auto-renewing subscription, Apple bills the next period shortly before the current one ends, unless you cancel first. A one-time purchase is not billed again on a schedule.</p>
  <ol>
    <li>Review or cancel a subscription on the <a href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener noreferrer">subscriptions page</a>. On iPhone or iPad you can also open Settings, tap your name at the top, then tap Subscriptions.</li>
    <li>After you cancel, the time you already paid for usually lasts until it ends. It just will not renew.</li>
    <li>A charge on your bank or payment method usually appears as Apple. The receipt email comes from Apple, not from invisilab.</li>
  </ol>
  <p>A free trial becomes a paid subscription if you do not cancel before it ends. The price and period are shown on the app’s purchase screen before you confirm.</p>
  <p>If you do not recognize a charge, look up the app name in your subscriptions, or email us the date and amount from the Apple receipt.</p>
</section>
<section id="sync">
  <h2>Sync and permissions</h2>
  <p>Some apps can sync through your own iCloud to devices signed in with the same Apple Account. There is no separate invisilab account to register. Not every app syncs. Without that feature, content stays on the original device.</p>
  <ol>
    <li>Sign both devices into the same Apple Account, and sign both into iCloud.</li>
    <li>Turn sync on in the app. Content can take a few minutes to appear.</li>
    <li>If it still does not: check the network, turn sync off and on, and make sure you are not signed into a different Apple Account.</li>
  </ol>
  <p>If sync was never on and there is no backup, the content exists only on that device. Deleting the app or replacing the device can make it unrecoverable.</p>
  <p>If the camera, Photos, Face ID, or notifications do not work, open Settings, find the app, turn on the permission it needs, then quit the app completely and open it again.</p>
  <p>If an app says its password cannot be recovered, that lock stays on the device. Deleting the app can delete what is stored inside it. Email us before you delete it if you are unsure.</p>
</section>
<section id="faq">
  <h2>Common questions</h2>
  <div class="support-faq">
    <details>
      <summary>Which products does this page cover?</summary>
      <p>This page covers StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English. If a tool on the website misbehaves, you can use the same email address. Tell us which app you mean.</p>
    </details>
    <details>
      <summary>I paid, and the feature is still locked.</summary>
      <p>Confirm the App Store is signed in with the Apple Account that paid, then tap Restore Purchases in the app. The same step applies after a new phone or a reinstall. If it is still locked, email us a screenshot of the message.</p>
    </details>
    <details>
      <summary>I moved to a new device.</summary>
      <p>Sign the App Store in with the original Apple Account, install the app, and restore the purchase. If the app can sync and sync was on for the old device, content shows up under that same account. Content that was never synced is still on the old device.</p>
    </details>
    <details>
      <summary>Why was I charged again?</summary>
      <p>An auto-renewing subscription bills each period. Check the next renewal date in your subscriptions and cancel if you do not want it. For a charge that already happened, ask Apple for a refund. A one-time purchase is not rebilled because of this.</p>
    </details>
    <details>
      <summary>Can you refund me directly?</summary>
      <p>No. Apple processes the payment, and we cannot see your payment method. Submit the request at reportaproblem.apple.com with the Apple Account that paid.</p>
    </details>
    <details>
      <summary>My data did not sync to another device.</summary>
      <p>Confirm both devices use the same Apple Account, sync is on in the app, and then wait a few minutes. If the app does not offer sync, content does not move to a new device on its own.</p>
    </details>
    <details>
      <summary>A child’s device cannot pay, or a purchase is missing there.</summary>
      <p>The purchase may belong to a parent’s Apple Account, and the payment may need a parent’s approval. Open the app with the account that actually paid, then restore the purchase.</p>
    </details>
  </div>
</section>
<section class="support-again" id="contact">
  <h2>Still stuck?</h2>
  <p>Email <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a> with the app name, the system version, and what happened. We read the mail and reply.</p>
  <p class="support-legal">The full rules for purchases and subscriptions are in the <a href="/terms-of-use/">Terms of Use</a>. How we handle personal information is in the <a href="/privacy-policy/">Privacy Policy</a>.</p>
</section>`
} as const;
