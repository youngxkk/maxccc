/** Short labels for the creator program and the share-for-membership event. Article HTML stays out of the shared dictionary. */
import { appRoster } from "./app-roster";

export const programSharedContent = {
  "zh-CN": {
    creator_link: "创作者计划",
    creator_page_title: "创作者计划 | invisilab",
    creator_page_desc: "创作者计划：任选星弈围棋、NexPaste、invsi、精灵壁纸或菠萝英语，申请免费会员并发布真实评测。",
    reward_link: "免费会员",
    reward_page_title: "免费会员 | invisilab",
    reward_page_desc: "分享星弈围棋、NexPaste、invsi、精灵壁纸或菠萝英语的真实体验。达到互动要求后发邮件，领取这个 App 的免费会员。"
  },
  "zh-TW": {
    creator_link: "創作者計畫",
    creator_page_title: "創作者計畫 | invisilab",
    creator_page_desc: "創作者計畫：任選星弈圍棋、NexPaste、invsi、精靈桌布或鳳梨英語，申請免費會員並發布真實評測。",
    reward_link: "免費會員",
    reward_page_title: "免費會員 | invisilab",
    reward_page_desc: "分享星弈圍棋、NexPaste、invsi、精靈桌布或鳳梨英語的真實體驗。達到互動要求後寄信，領取這個 App 的免費會員。"
  },
  en: {
    creator_link: "Creator program",
    creator_page_title: "Creator program | invisilab",
    creator_page_desc: "Creator program for StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English. Ask for a free membership and publish an honest review.",
    reward_link: "Free membership",
    reward_page_title: "Free membership | invisilab",
    reward_page_desc: "Share a real post about StarYi Go, NexPaste, invsi, Pixie Wallpaper or Pineapple English. Email us when it qualifies for a free membership."
  }
} as const;

const appsZh = appRoster["zh-CN"];
const appsTw = appRoster["zh-TW"];
const appsEn = appRoster.en;

export const creatorHtml = {
  "zh-CN": `<p class="note-kicker">invisilab</p>
<h1>创作者计划</h1>
<p class="note-lede">你已经有自己的读者、观众或听众。任选星弈围棋、NexPaste、invsi、精灵壁纸或菠萝英语，我们给你这个 App 的免费会员，方便你用完整功能做一条真实评测。</p>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>只用邮件申请</span>
  <strong>invisilab@gmail.com</strong>
  <span>写上你的名字、平台链接、想评测的 App，以及一张能看出账号归你所有的截图。</span>
</a>
<nav class="note-jumps">
  <a href="#about">计划说明</a>
  <a href="#requirements">申请条件</a>
  <a href="#offer">你会得到</a>
  <a href="#apply">怎么申请</a>
</nav>
<section id="about">
  <h2>计划说明</h2>
  <p>星弈围棋、NexPaste、invsi、精灵壁纸和菠萝英语各做各的事。计划本身是同一个：你选一个愿意连续用一段时间的，我们开通它的会员，你再按自己的方式写或拍。</p>
  <p>博客、播客、视频、图文社区都可以。不限哪一个平台。</p>
  ${appsZh}
  <p>关注者还没到下面的数目，但你已经在用某个 App？请改走 <a href="/free-membership/">免费会员</a>，先发布，达标后再来信。</p>
</section>
<section id="requirements">
  <h2>申请条件</h2>
  <h3>基础</h3>
  <ul>
    <li>在一个公开平台上，真实关注者大约在 1,000 人以上。</li>
    <li>最近三个月里，至少公开发过一条内容。</li>
    <li>愿意先自己用，再写你的真实感受，不接受别人代写。</li>
  </ul>
  <h3>账号是你的</h3>
  <ul>
    <li>附上主页链接。</li>
    <li>附一张截图，里面要能看出你管理这个账号，例如出现编辑、数据后台，或其他只有号主能看见的入口。</li>
  </ul>
  <h3>我们还会看</h3>
  <ul>
    <li>平时的观看、点赞和评论是否跟关注者规模大致相称。</li>
    <li>账号是不是还在更新。</li>
    <li>看不出是本人、长时间没有更新，或互动明显异常的申请，我们可能不通过。</li>
  </ul>
</section>
<section id="offer">
  <h2>你会得到</h2>
  <ul>
    <li>你指定的一个 App 的免费会员。它如果在卖买断或终身，就按那个方案开通；如果只有订阅，开通 1 年。会员可以留下，不用归还。</li>
    <li>这个 App 的付费功能都可以用。其他 App 不会一起送。</li>
    <li>形式由你定：视频、图文、直播、播客或长文。</li>
    <li>没有交稿日期，也不规定你之后还要更新几次。</li>
    <li>不要求写成好评，也不提供台词或提纲。</li>
    <li>评测公开之后，如果想再要一份会员给读者抽奖，可以另写一封邮件。</li>
  </ul>
  <h2>我们只期待两件事</h2>
  <ul>
    <li>用过之后，公开一条基于自己体验的评测。</li>
    <li>发布后把链接寄回来。</li>
  </ul>
</section>
<section id="apply">
  <h2>怎么申请</h2>
  <p>发到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。这是唯一的申请方式。</p>
  <ol>
    <li>你的名字、平台主页，以及想评测的是哪一个 App。</li>
    <li>能证明账号归你的截图。</li>
    <li>关注者大概有多少，最近一条内容的链接也可以附上。</li>
  </ol>
  <p>我们人工看信，通常在几个工作日内回复。开通方式写在回复里。</p>
</section>
<section id="faq">
  <h2>常见问题</h2>
  <div class="note-faq">
    <details>
      <summary>可以一次申请好几个 App 吗？</summary>
      <p>一封申请对应一个 App。你如果确实会分别评测，可以在邮件里说明，我们按你最想先做的那个开通。</p>
    </details>
    <details>
      <summary>评测一定要夸吗？</summary>
      <p>不用。写你用到的地方，也包括不合适的地方。我们不改你的结论。</p>
    </details>
    <details>
      <summary>网站上的小工具能申请吗？</summary>
      <p>不能。那些工具没有会员。这个计划只覆盖 App Store 上的 invisilab App。</p>
    </details>
  </div>
</section>`,
  "zh-TW": `<p class="note-kicker">invisilab</p>
<h1>創作者計畫</h1>
<p class="note-lede">你已經有自己的讀者、觀眾或聽眾。任選星弈圍棋、NexPaste、invsi、精靈桌布或鳳梨英語，我們給你這個 App 的免費會員，方便你用完整功能做一則真實評測。</p>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>只用郵件申請</span>
  <strong>invisilab@gmail.com</strong>
  <span>寫上你的名字、平台連結、想評測的 App，以及一張能看出帳號歸你所有的截圖。</span>
</a>
<nav class="note-jumps">
  <a href="#about">計畫說明</a>
  <a href="#requirements">申請條件</a>
  <a href="#offer">你會得到</a>
  <a href="#apply">怎麼申請</a>
</nav>
<section id="about">
  <h2>計畫說明</h2>
  <p>星弈圍棋、NexPaste、invsi、精靈桌布和鳳梨英語各做各的事。計畫本身是同一個：你選一個願意連續用一段時間的，我們開通它的會員，你再按自己的方式寫或拍。</p>
  <p>部落格、播客、影片、圖文社群都可以。不限哪一個平台。</p>
  ${appsTw}
  <p>關注者還沒到下面的數目，但你已經在用某個 App？請改走 <a href="/free-membership/">免費會員</a>，先發布，達標後再來信。</p>
</section>
<section id="requirements">
  <h2>申請條件</h2>
  <h3>基礎</h3>
  <ul>
    <li>在一個公開平台上，真實關注者大約在 1,000 人以上。</li>
    <li>最近三個月裡，至少公開發過一則內容。</li>
    <li>願意先自己用，再寫你的真實感受，不接受別人代寫。</li>
  </ul>
  <h3>帳號是你的</h3>
  <ul>
    <li>附上主頁連結。</li>
    <li>附一張截圖，裡面要能看出你管理這個帳號，例如出現編輯、數據後台，或其他只有號主能看見的入口。</li>
  </ul>
  <h3>我們還會看</h3>
  <ul>
    <li>平時的觀看、點讚和評論是否跟關注者規模大致相稱。</li>
    <li>帳號是不是還在更新。</li>
    <li>看不出是本人、長時間沒有更新，或互動明顯異常的申請，我們可能不通過。</li>
  </ul>
</section>
<section id="offer">
  <h2>你會得到</h2>
  <ul>
    <li>你指定的一個 App 的免費會員。它如果在賣買斷或終身，就按那個方案開通；如果只有訂閱，開通 1 年。會員可以留下，不用歸還。</li>
    <li>這個 App 的付費功能都可以用。其他 App 不會一起送。</li>
    <li>形式由你定：影片、圖文、直播、播客或長文。</li>
    <li>沒有交稿日期，也不規定你之後還要更新幾次。</li>
    <li>不要求寫成好評，也不提供台詞或提綱。</li>
    <li>評測公開之後，如果想再要一份會員給讀者抽獎，可以另寫一封郵件。</li>
  </ul>
  <h2>我們只期待兩件事</h2>
  <ul>
    <li>用過之後，公開一則基於自己體驗的評測。</li>
    <li>發布後把連結寄回來。</li>
  </ul>
</section>
<section id="apply">
  <h2>怎麼申請</h2>
  <p>發到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。這是唯一的申請方式。</p>
  <ol>
    <li>你的名字、平台主頁，以及想評測的是哪一個 App。</li>
    <li>能證明帳號歸你的截圖。</li>
    <li>關注者大概有多少，最近一則內容的連結也可以附上。</li>
  </ol>
  <p>我們人工看信，通常在幾個工作日內回覆。開通方式寫在回覆裡。</p>
</section>
<section id="faq">
  <h2>常見問題</h2>
  <div class="note-faq">
    <details>
      <summary>可以一次申請好幾個 App 嗎？</summary>
      <p>一封申請對應一個 App。你如果確實會分別評測，可以在郵件裡說明，我們按你最想先做的那個開通。</p>
    </details>
    <details>
      <summary>評測一定要誇嗎？</summary>
      <p>不用。寫你用到的地方，也包括不合適的地方。我們不改你的結論。</p>
    </details>
    <details>
      <summary>網站上的小工具能申請嗎？</summary>
      <p>不能。那些工具沒有會員。這個計畫只覆蓋 App Store 上的 invisilab App。</p>
    </details>
  </div>
</section>`,
  en: `<p class="note-kicker">invisilab</p>
<h1>Creator program</h1>
<p class="note-lede">You already have readers, viewers, or listeners. Pick StarYi Go, NexPaste, invsi, Pixie Wallpaper, or Pineapple English. We open a free membership so you can use the paid features and publish an honest review.</p>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>Email is the only way to apply</span>
  <strong>invisilab@gmail.com</strong>
  <span>Include your name, a link to your profile, the app you want to review, and a screenshot that shows the account is yours.</span>
</a>
<nav class="note-jumps">
  <a href="#about">The program</a>
  <a href="#requirements">Who can apply</a>
  <a href="#offer">What you receive</a>
  <a href="#apply">How to apply</a>
</nav>
<section id="about">
  <h2>The program</h2>
  <p>StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English do different jobs. The offer is the same. Choose one you will actually use for a while. We open its membership. You review it in your own voice.</p>
  <p>A blog, a podcast, a video, or a post is fine. Any public platform.</p>
  ${appsEn}
  <p>Under the audience size below, but you already use an app? Use the <a href="/free-membership/">free membership</a> event instead: publish first, then email us if the post qualifies.</p>
</section>
<section id="requirements">
  <h2>Who can apply</h2>
  <h3>The baseline</h3>
  <ul>
    <li>About 1,000 real followers on one public platform.</li>
    <li>At least one public post in the last three months.</li>
    <li>You will use the app yourself. We do not accept reviews written by someone else.</li>
  </ul>
  <h3>The account is yours</h3>
  <ul>
    <li>Send the profile link.</li>
    <li>Send a screenshot that shows you manage the account: an edit control, analytics, or another view only the owner sees.</li>
  </ul>
  <h3>What we also look at</h3>
  <ul>
    <li>Whether views, likes, and comments roughly fit the size of the audience.</li>
    <li>Whether the account is still publishing.</li>
    <li>We may decline applications that do not look like the owner, have gone quiet, or show unusual engagement.</li>
  </ul>
</section>
<section id="offer">
  <h2>What you receive</h2>
  <ul>
    <li>A free membership for the one app you name. If that app sells a one-time or lifetime unlock, that is what we open. If it only sells a subscription, we open one year. You keep it.</li>
    <li>The paid features of that app. Other apps are not included.</li>
    <li>Any format: video, images and text, a livestream, a podcast, or a long post.</li>
    <li>No due date, and no quota for later posts.</li>
    <li>No requirement to be positive. We do not send a script or an outline.</li>
    <li>After the review is public, you can email us if you want one extra membership to give away to a reader.</li>
  </ul>
  <h2>Two things we ask</h2>
  <ul>
    <li>After you have used it, publish one review based on that use.</li>
    <li>Send us the link.</li>
  </ul>
</section>
<section id="apply">
  <h2>How to apply</h2>
  <p>Email <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>. That is the only way in.</p>
  <ol>
    <li>Your name, the profile, and which app you want to review.</li>
    <li>A screenshot showing the account is yours.</li>
    <li>A rough follower count. A link to a recent post helps.</li>
  </ol>
  <p>A person reads the mail and usually replies within a few working days. The reply explains how the membership is opened.</p>
</section>
<section id="faq">
  <h2>Questions</h2>
  <div class="note-faq">
    <details>
      <summary>Can I apply for several apps at once?</summary>
      <p>One email is for one app. If you will review more than one, say so, and we will start with the app you want to do first.</p>
    </details>
    <details>
      <summary>Does the review have to be positive?</summary>
      <p>No. Write what worked and what did not. We do not edit your conclusion.</p>
    </details>
    <details>
      <summary>Do the website tools qualify?</summary>
      <p>No. Those tools have no membership. This program is only for invisilab apps on the App Store.</p>
    </details>
  </div>
</section>`
} as const;

export const rewardHtml = {
  "zh-CN": `<p class="note-kicker">invisilab</p>
<h1>分享一个 App，领取免费会员</h1>
<p class="note-lede">任选一个你真的在用的：星弈围棋、NexPaste、invsi、精灵壁纸或菠萝英语。发一条帖子并公开留住，就可以领取这个 App 的会员。</p>
<p class="note-banner">这是限时活动，门槛和奖励可能调整，也可能结束。你在活动还开着的时候发出的内容，活动结束后仍然可以按发布当时页面上的标准来信兑换。</p>
<section id="reward">
  <h2>三档奖励</h2>
  <div class="tier-stack">
    <div class="tier">
      <strong>1 个月</strong>
      <p>发一条帖子，公开满 3 天。</p>
    </div>
    <div class="tier">
      <strong>1 年</strong>
      <p>同一条帖子公开满 1 个月，并且超过 10 个赞。</p>
    </div>
    <div class="tier">
      <strong>终身</strong>
      <p>同一条帖子公开满 1 个月，并且超过 100 个赞。</p>
    </div>
  </div>
  <p>三档都只发给这篇帖子介绍的那一个 App。天数从发布当天算起，来信时帖子还要公开着。1 年和终身看赞的数量，不看浏览。</p>
  <p>终身按这个 App 正在卖的买断或终身开通。它如果只有订阅，就开通最长的那一档。</p>
  <p>已经买过这个 App 的，请写上大致的购买时间。我们不能代替 Apple 退款，达标之后改为把会员往后顺延。</p>
</section>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>只用邮件兑换</span>
  <strong>invisilab@gmail.com</strong>
  <span>附上帖子链接、能看出发布日期的截图，以及是哪一个 App。领 1 年或终身时，截图里还要看得见赞数。没有别的兑换入口。</span>
</a>
<nav class="note-jumps">
  <a href="#reward">三档奖励</a>
  <a href="#join">怎么参加</a>
  <a href="#ideas">可以写什么</a>
  <a href="#rules">请注意</a>
</nav>
<section id="about">
  <h2>活动说明</h2>
  <p>不用先有很多粉丝。小红书、B 站、抖音、视频号、微博、知乎、公众号、博客，以及 YouTube、TikTok、Instagram 或其他公开平台，都可以。</p>
  <p>星弈围棋、NexPaste、invsi、精灵壁纸和菠萝英语各做各的事。奖励只发给你这篇内容介绍的那一个，不会自动变成另一个 App 的会员。一篇内容只兑换一次。</p>
  ${appsZh}
  <p>已经有稳定读者、希望先拿到会员再评测的，请走 <a href="/creators/">创作者计划</a>。</p>
</section>
<section id="join">
  <h2>怎么参加</h2>
  <ol>
    <li>用自己的话发布原创内容。图文、短视频、长文或帖子都可以。请围绕一个你用过的 App，不要把几个产品拼成一则介绍。</li>
    <li>让人认得出是哪一个。名字出现在标题、正文、口播或字幕里，或者画面里有它的界面。平台允许放链接时，带上它在 maxc.cc 的介绍页，或 App Store 页面。</li>
    <li>留好链接，以及一张能看出发布日期、并且看得出是你的账号的截图。领 1 年或终身时，让赞数也出现在截图里。</li>
  </ol>
</section>
<section id="ideas">
  <h2>可以写什么</h2>
  <p>下面是方向，不是标题，也不用照着写。</p>
  <ul>
    <li>它进了你的哪一个日常，替代了你以前的哪一步。</li>
    <li>一个具体的界面或操作，值得讲给和你情况相近的人。</li>
    <li>它适合谁，以及它不适合谁。</li>
    <li>换设备、恢复购买或打开同步时，你实际碰到了什么。</li>
  </ul>
</section>
<section id="rules">
  <h2>请注意</h2>
  <ul>
    <li>请发原创。不要搬运，也不要整段复制介绍页。</li>
    <li>不要刷赞或互赞。发现这类情况就不兑换。</li>
    <li>内容要保持公开。兑换之后删掉或隐藏的，已经开通的会员可能会收回。</li>
    <li>一篇里如果还提到别的产品，这个 App 仍然要能被看清楚。</li>
    <li>不要求只写优点。真实的使用过程就够了。</li>
    <li>不同的 App 可以各发一篇，各自计算。同一篇不能兑换两次。</li>
  </ul>
</section>
<section class="note-end" id="redeem">
  <h2>兑换</h2>
  <p>只发邮件到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。</p>
  <ol>
    <li>平台和内容链接。</li>
    <li>能看出发布日期、并且看得出账号是你的截图。领 1 年或终身时，还要看得出赞数。</li>
    <li>你希望开通会员的邮箱，以及是哪一个 App。</li>
    <li>如果已经买过这个 App，写上大致的购买时间。</li>
  </ol>
  <p>我们人工看信，通常在几个工作日内回复。会员怎么开通，写在回复里。</p>
</section>`,
  "zh-TW": `<p class="note-kicker">invisilab</p>
<h1>分享一個 App，領取免費會員</h1>
<p class="note-lede">任選一個你真的在用的：星弈圍棋、NexPaste、invsi、精靈桌布或鳳梨英語。發一則貼文並公開留住，就可以領取這個 App 的會員。</p>
<p class="note-banner">這是限時活動，門檻和獎勵可能調整，也可能結束。你在活動還開著的時候發出的內容，活動結束後仍然可以按發布當時頁面上的標準來信兌換。</p>
<section id="reward">
  <h2>三檔獎勵</h2>
  <div class="tier-stack">
    <div class="tier">
      <strong>1 個月</strong>
      <p>發一則貼文，公開滿 3 天。</p>
    </div>
    <div class="tier">
      <strong>1 年</strong>
      <p>同一則貼文公開滿 1 個月，並且超過 10 個讚。</p>
    </div>
    <div class="tier">
      <strong>終身</strong>
      <p>同一則貼文公開滿 1 個月，並且超過 100 個讚。</p>
    </div>
  </div>
  <p>三檔都只發給這則貼文介紹的那一個 App。天數從發布當天算起，來信時貼文還要公開著。1 年和終身看讚的數量，不看瀏覽。</p>
  <p>終身按這個 App 正在賣的買斷或終身開通。它如果只有訂閱，就開通最長的那一檔。</p>
  <p>已經買過這個 App 的，請寫上大致的購買時間。我們不能代替 Apple 退款，達標之後改為把會員往後順延。</p>
</section>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>只用郵件兌換</span>
  <strong>invisilab@gmail.com</strong>
  <span>附上貼文連結、能看出發布日期的截圖，以及是哪一個 App。領 1 年或終身時，截圖裡還要看得見讚數。沒有別的兌換入口。</span>
</a>
<nav class="note-jumps">
  <a href="#reward">三檔獎勵</a>
  <a href="#join">怎麼參加</a>
  <a href="#ideas">可以寫什麼</a>
  <a href="#rules">請注意</a>
</nav>
<section id="about">
  <h2>活動說明</h2>
  <p>不用先有很多粉絲。小紅書、B 站、抖音、視頻號、微博、知乎、公眾號、部落格，以及 YouTube、TikTok、Instagram 或其他公開平台，都可以。</p>
  <p>星弈圍棋、NexPaste、invsi、精靈桌布和鳳梨英語各做各的事。獎勵只發給你這篇內容介紹的那一個，不會自動變成另一個 App 的會員。一篇內容只兌換一次。</p>
  ${appsTw}
  <p>已經有穩定讀者、希望先拿到會員再評測的，請走 <a href="/creators/">創作者計畫</a>。</p>
</section>
<section id="join">
  <h2>怎麼參加</h2>
  <ol>
    <li>用自己的話發布原創內容。圖文、短影片、長文或帖子都可以。請圍繞一個你用過的 App，不要把幾個產品拼成一則介紹。</li>
    <li>讓人認得出是哪一個。名字出現在標題、正文、口播或字幕裡，或者畫面裡有它的介面。平台允許放連結時，帶上它在 maxc.cc 的介紹頁，或 App Store 頁面。</li>
    <li>留好連結，以及一張能看出發布日期、並且看得出是你的帳號的截圖。領 1 年或終身時，讓讚數也出現在截圖裡。</li>
  </ol>
</section>
<section id="ideas">
  <h2>可以寫什麼</h2>
  <p>下面是方向，不是標題，也不用照著寫。</p>
  <ul>
    <li>它進了你的哪一個日常，替代了你以前的哪一步。</li>
    <li>一個具體的介面或操作，值得講給和你情況相近的人。</li>
    <li>它適合誰，以及它不適合誰。</li>
    <li>換裝置、恢復購買或打開同步時，你實際碰到了什麼。</li>
  </ul>
</section>
<section id="rules">
  <h2>請注意</h2>
  <ul>
    <li>請發原創。不要搬運，也不要整段複製介紹頁。</li>
    <li>不要刷讚或互讚。發現這類情況就不兌換。</li>
    <li>內容要保持公開。兌換之後刪掉或隱藏的，已經開通的會員可能會收回。</li>
    <li>一篇裡如果還提到別的產品，這個 App 仍然要能被看清楚。</li>
    <li>不要求只寫優點。真實的使用過程就夠了。</li>
    <li>不同的 App 可以各發一篇，各自計算。同一篇不能兌換兩次。</li>
  </ul>
</section>
<section class="note-end" id="redeem">
  <h2>兌換</h2>
  <p>只寄信到 <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a>。</p>
  <ol>
    <li>平台和內容連結。</li>
    <li>能看出發布日期、並且看得出帳號是你的截圖。領 1 年或終身時，還要看得出讚數。</li>
    <li>你希望開通會員的信箱，以及是哪一個 App。</li>
    <li>如果已經買過這個 App，寫上大致的購買時間。</li>
  </ol>
  <p>我們人工看信，通常在幾個工作日內回覆。會員怎麼開通，寫在回覆裡。</p>
</section>`,
  en: `<p class="note-kicker">invisilab</p>
<h1>Share one app. Get a free membership.</h1>
<p class="note-lede">Pick StarYi Go, NexPaste, invsi, Pixie Wallpaper, or Pineapple English, whichever you actually use. Publish one post and leave it up. That is enough to claim a membership for that app.</p>
<p class="note-banner">This is a limited event. The bar and the reward can change, and the event can end. A post published while it is open can still be redeemed afterwards, using the rules on this page at the time you posted.</p>
<section id="reward">
  <h2>Three rewards</h2>
  <div class="tier-stack">
    <div class="tier">
      <strong>1 month</strong>
      <p>Publish one post and leave it public for at least 3 days.</p>
    </div>
    <div class="tier">
      <strong>1 year</strong>
      <p>Leave that same post public for at least 1 month, with more than 10 likes.</p>
    </div>
    <div class="tier">
      <strong>Lifetime</strong>
      <p>Leave that same post public for at least 1 month, with more than 100 likes.</p>
    </div>
  </div>
  <p>Each reward is only for the one app that post is about. Days start on the publish date, and the post still has to be public when you email. The 1-year and lifetime rewards count likes, not views.</p>
  <p>Lifetime means the one-time or lifetime unlock that app sells. If it only sells a subscription, we open the longest plan it has.</p>
  <p>If you already paid for that app, include the rough purchase date. We cannot refund an Apple charge. Once the post qualifies, we extend the membership instead.</p>
</section>
<a class="note-mail" href="mailto:invisilab@gmail.com">
  <span>Email is the only way to redeem</span>
  <strong>invisilab@gmail.com</strong>
  <span>Include the link, a screenshot that shows the publish date, and which app the post is about. For 1 year or lifetime, the screenshot also needs to show the likes. There is no other way to claim it.</span>
</a>
<nav class="note-jumps">
  <a href="#reward">Three rewards</a>
  <a href="#join">How to join</a>
  <a href="#ideas">What to write</a>
  <a href="#rules">Please note</a>
</nav>
<section id="about">
  <h2>The event</h2>
  <p>You do not need a large audience. Xiaohongshu, Bilibili, Douyin, WeChat Channels, Weibo, Zhihu, a newsletter, a blog, YouTube, TikTok, Instagram, or another public platform all count.</p>
  <p>StarYi Go, NexPaste, invsi, Pixie Wallpaper and Pineapple English do different jobs. The reward is only for the app that post is about. It does not unlock a different app. One post can be redeemed once.</p>
  ${appsEn}
  <p>If you already publish for a steady audience and want the membership before you review, use the <a href="/creators/">creator program</a>.</p>
</section>
<section id="join">
  <h2>How to join</h2>
  <ol>
    <li>Publish something original, in your own words. Images and text, a short video, a long post, or a forum note all work. Stay with one app you have used. Do not staple several products into one ad.</li>
    <li>Make the app recognizable. Its name should appear in the title, the text, the narration, or the captions, or its interface should be on screen. If the platform allows links, add its page on maxc.cc or its App Store page.</li>
    <li>Keep the link, and a screenshot that shows the publish date and that the account is yours. For 1 year or lifetime, the likes need to be visible too.</li>
  </ol>
</section>
<section id="ideas">
  <h2>What to write</h2>
  <p>These are directions, not titles, and you do not need to follow them.</p>
  <ul>
    <li>Which part of your day it entered, and which old step it replaced.</li>
    <li>One screen or one gesture worth explaining to someone in a similar spot.</li>
    <li>Who it fits, and who it does not.</li>
    <li>What actually happened when you changed devices, restored a purchase, or turned sync on.</li>
  </ul>
</section>
<section id="rules">
  <h2>Please note</h2>
  <ul>
    <li>Post original work. Do not repost someone else's, and do not paste the product page.</li>
    <li>Do not buy likes or trade likes. Posts that do this are not redeemed.</li>
    <li>Leave the post public. If you delete or hide it after redeeming, the membership can be revoked.</li>
    <li>If the post mentions other products, this app still has to be easy to see.</li>
    <li>You do not have to list only the good parts. A real account of using it is enough.</li>
    <li>A separate post can qualify a different app. The same post cannot be redeemed twice.</li>
  </ul>
</section>
<section class="note-end" id="redeem">
  <h2>Redeem</h2>
  <p>Email <a href="mailto:invisilab@gmail.com">invisilab@gmail.com</a> only.</p>
  <ol>
    <li>The platform and the link.</li>
    <li>A screenshot that shows the publish date and that the account is yours. For 1 year or lifetime, it also needs to show the likes.</li>
    <li>The email that should receive the membership, and which app.</li>
    <li>If you already paid for that app, the rough purchase date.</li>
  </ol>
  <p>A person reads the mail and usually replies within a few working days. The reply explains how the membership is opened.</p>
</section>`
} as const;
