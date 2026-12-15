// Keep search descriptions and structured data aligned with the visible product copy.
export const productSeo = {
  nexpaste: {
    name: 'NexPaste', alternateName: 'NexPaste 剪贴板管理器',
    title: 'NexPaste — Mac、iPhone、iPad 剪贴板管理器与 iCloud 同步',
    metaTitle: 'NexPaste — Mac/iOS 离线剪贴板管理器与 iCloud 同步',
    metaDescription: '超轻量的 Mac、iPhone、iPad 剪贴板管理器：支持文字、图片、链接与文件历史搜索、标签收藏与敏感应用排除，离线运行，Pro 可选 iCloud 同步。',
    description: 'NexPaste 是超轻量的剪贴板管理器，记住你复制过的内容，并在 Mac、iPhone 和 iPad 间同步。Mac 自动保存文字、链接、图片和文件引用，支持搜索、标签、收藏与快捷键粘贴；可离线使用，不含第三方 SDK，可排除密码管理器等敏感应用。Pro 通过你自己的 iCloud 同步。普通历史最多保留 500 条。',
    category: 'ProductivityApplication', os: 'macOS, iOS, iPadOS', image: '/images/nexpaste-icon.png', store: '6761368515',
    features: ['Mac 剪贴板历史与搜索', '文字、链接、图片和文件引用', '最多 500 条普通历史', '标签、收藏与快捷键粘贴', '居中、顶部、左右侧面板与菜单栏迷你面板', '可排除密码管理器等敏感应用', '本地运行、可离线使用、无第三方 SDK', 'iPhone 和 iPad 应用及桌面小组件', 'Pro 可选 iCloud 三端同步'],
    questions: [
      ['iPhone 会在后台持续记录剪贴板吗？', '不会。iPhone 与 iPad 需要通过应用或小组件保存文字、链接和图片；Mac 支持自动记录，也可暂停或排除指定应用。'],
      ['文件会复制进 NexPaste 吗？', 'Mac 保存的是文件引用，并不是文件备份。请保留原文件；移动或删除原文件后，引用可能无法继续使用。'],
      ['NexPaste 支持哪些设备？', 'NexPaste 支持 Mac、iPhone 和 iPad。Mac 可自动记录剪贴板，移动端通过应用或小组件保存内容。'],
      ['NexPaste 可以同步剪贴板吗？', 'Pro 用户可开启 iCloud 同步，在使用同一 Apple 账户的 Mac、iPhone 和 iPad 间共享保存的内容。同步使用苹果原生 iCloud 框架，数据占用你自己的 iCloud 空间，不经过第三方云服务。'],
      ['NexPaste 会保存密码吗？', 'NexPaste 在本地运行，不含第三方 SDK。你可以排除密码管理器和其他敏感应用，从这些应用复制的内容不会被保存。'],
      ['NexPaste 可以免费使用吗？', '基础功能可以免费使用，升级 Pro 可解锁全部高级功能，包括 iCloud 同步。'],
    ],
  },
  transnap: {
    name: 'Transnap', alternateName: 'Transnap 菜单栏翻译',
    title: 'Transnap — Mac 菜单栏秒速翻译，支持离线与翻译历史',
    metaTitle: 'Transnap — Mac 菜单栏离线翻译工具与本地历史',
    metaDescription: '超轻量的 macOS 菜单栏翻译工具：自动读取剪贴板秒速翻译，基于系统原生翻译引擎支持离线语言包，本地保留翻译历史，无广告无追踪。',
    description: 'Transnap 是 macOS 上超轻量的菜单栏翻译工具。打开面板时自动读取剪贴板里最新的文字并立即翻译；使用 macOS 系统原生翻译，可下载离线语言包，没有网络也能用。翻译记录保存在本机，可随时翻阅和一键复制。',
    category: 'ProductivityApplication', os: 'macOS', image: '/images/transnap-icon.png', store: '6762361410',
    features: ['macOS 菜单栏翻译', '打开面板自动翻译剪贴板文字', 'macOS 原生翻译引擎', '离线语言包查看与下载', '本地翻译历史与一键复制', '手动输入、回车翻译', '深浅色外观与登录时启动'],
    questions: [
      ['Transnap 是什么软件？', 'Transnap 是为 Mac 打造的菜单栏翻译工具。复制文字后打开面板，它会自动读取剪贴板并立即翻译，同时保留翻译历史。'],
      ['Transnap 可以离线翻译吗？', '可以。Transnap 使用 macOS 系统原生翻译，可以在应用内查看和下载离线语言包，下载后没有网络也能翻译。'],
      ['Transnap 需要什么系统？', 'Transnap 适用于 macOS 15 及以上版本的 Mac。'],
    ],
  },
  invsi: {
    name: 'invsi', alternateName: 'invsi 隐私保险箱',
    title: 'invsi — iPhone、iPad 照片视频保险箱、私密文件与应用锁',
    metaTitle: 'invsi — iPhone 隐私照片保险箱、私密文件与应用锁',
    metaDescription: 'iPhone 与 iPad 本地隐私保险箱与应用锁：密码保护私密照片、视频和文件，支持计算器/计时器入口与定时应用锁，无云端上传、无广告。',
    description: 'invsi 是适用于 iPhone 和 iPad 的隐私保险箱和应用锁。导入照片、视频和文件，输入专属密码才能查看；可锁定所选应用并设置自动解锁时长，也可在孩子使用手机时限制游戏。无广告、无通知、无需注册，数据只保存在你的设备上。',
    category: 'UtilitiesApplication', os: 'iOS, iPadOS', image: '/images/invis.webp', store: '6444667120',
    features: ['私密照片、视频和文件管理', '专属密码入口', '应用锁与定时自动解锁', '孩子使用时限制游戏和不当内容', '计算器入口', '专注计时器入口', '无广告、无通知、无需注册', '数据只保存在本机'],
    questions: [
      ['invsi 是什么软件？', 'invsi 是面向 iPhone 和 iPad 的隐私保险箱和应用锁，将私密照片、视频和文件集中放入专属密码保护的空间。手机借给别人时，哪些内容可以看由你决定。'],
      ['invsi 有哪些入口和保护功能？', 'invsi 提供计算器和专注计时器入口，并支持应用锁。你可以锁定所选应用，也可以设置时长，到时自动恢复。'],
      ['invsi 会上传我的照片吗？', '不会。invsi 是本地应用，没有服务器，所有数据只保存在你的设备上。也因此无法找回密码，请妥善保管，并备份重要内容。'],
    ],
  },
  'pixie-wallpaper': {
    name: '精灵壁纸 Pixie', alternateName: 'Pixie Wallpaper',
    title: '精灵壁纸 Pixie — iPhone、iPad 高清壁纸、聊天背景与每日精选',
    metaTitle: '精灵壁纸 Pixie — iPhone/iPad 无广告高清壁纸与每日精选',
    metaDescription: '干净轻量的 iPhone、iPad 壁纸应用：50,000+ 精选高清壁纸每日更新，含灵动岛壁纸与聊天背景，无广告无需注册，支持 iCloud 收藏同步。',
    description: '精灵壁纸 Pixie 是干净、轻量的 iPhone 和 iPad 壁纸应用，首页每天更新精选高清壁纸，涵盖风景、国风、动漫、人物、光影、纹理、灵动岛创意壁纸、聊天背景等数十种分类，并提供折叠屏横屏壁纸。没有广告和弹窗，无需注册即可下载，支持全屏预览、保存到相册及 iCloud 收藏同步。',
    category: 'LifestyleApplication', os: 'iOS, iPadOS', image: '/images/pixie.webp', store: '6446266063',
    features: ['每日精选高清壁纸', '风景、国风、动漫、人物、光影、纹理等数十种分类', '灵动岛创意壁纸与聊天背景', '折叠屏横屏壁纸', '全屏壁纸预览', '保存壁纸到相册', 'iCloud 收藏同步', '无广告、无弹窗、无需注册'],
    questions: [
      ['精灵壁纸 Pixie 提供哪些壁纸？', '精灵壁纸提供风景、极简、抽象艺术、人物及趣味插画等风格，也有适配灵动岛的创意壁纸、聊天背景和折叠屏横屏壁纸，适用于 iPhone 和 iPad，并持续更新每日精选。'],
      ['如何预览和保存喜欢的壁纸？', '在精灵壁纸 App 中可以全屏预览，收藏喜欢的图片或保存到相册。收藏支持通过 iCloud 同步。网页画廊也可点击图片预览。'],
      ['精灵壁纸需要注册吗？有广告吗？', '无需注册登录，打开就能下载壁纸，也没有广告和弹窗。基础功能免费，会员可解锁全部高级功能。'],
    ],
  },
  'pineapple-english': {
    name: '菠萝英语', alternateName: 'Pineapple English',
    title: '菠萝英语 Pineapple English — 儿童英语单词连连看与看图听音启蒙',
    metaTitle: '菠萝英语 — 3–10 岁儿童看图听音英语启蒙与单词游戏',
    metaDescription: '面向 3–10 岁儿童的 iPhone/iPad 英语单词启蒙 App：3000+ 配图单词、英美发音、单词连连看与 CEFR/剑桥词书，无广告零追踪。',
    description: '菠萝英语是面向 3–10 岁儿童的 iPhone、iPad 英语单词启蒙应用。看图、听音、匹配、消除，在单词连连看和听音选图游戏中反复练习 3000+ 常用英语单词，建立“图片—英文”的直接联系。提供 50+ 主题、CEFR 与剑桥少儿英语词书、英美发音及间隔复习，并为 iPad 大屏优化。',
    category: 'EducationalApplication', os: 'iOS, iPadOS', image: '/images/pinaappleenglish.webp', store: '6451401303',
    features: ['3000+ 配图英语单词', '50+ 生活与兴趣主题', 'CEFR 与剑桥少儿英语词书', '英式与美式发音', '单词连连看', '听音选图', '可设置自动播放和播放次数', '间隔复习', '为 iPad 大屏优化', '100+ 单词永久免费体验'],
    questions: [
      ['菠萝英语适合多大的孩子？', '菠萝英语面向 3–10 岁儿童，用插画单词卡、发音和小游戏帮助孩子开始认识英语，支持 iPhone 和 iPad。'],
      ['菠萝英语如何学习和复习单词？', '孩子可以看配图、听英式或美式发音，再通过听音选图和单词连连看练习。词汇按生活主题、CEFR 和剑桥词书组织，并提供间隔复习。'],
      ['菠萝英语可以免费使用吗？', '可以永久免费体验 100+ 单词的全部功能。Pro 解锁全部 3000+ 单词和所有单词游戏，提供月度、年度订阅和一次性永久会员。'],
      ['菠萝英语支持哪些界面语言？', '支持英语、简体中文、繁体中文、日语、德语、西班牙语和韩语界面，单词发音为英式和美式英语。'],
    ],
  },
  'are-you-ok': {
    name: 'Are You OK', alternateName: 'Are You OK 失联预警',
    title: 'Are You OK — 独居与独自旅行的每日平安打卡、失联邮件预警',
    metaTitle: 'Are You OK — 独居每日平安打卡与失联自动邮件预警',
    metaDescription: '为独居与独自旅行者打造的 iPhone 失联预警 App：每天一键平安打卡，超时未打卡自动向紧急联系人发邮件，不定位、不监听。',
    description: 'Are You OK 是一款失联预警工具，适合独居、一个人旅行的人。设置紧急联系人邮箱和超时时间，每天点一下确认平安；如果在设定时间内未打卡，应用会向联系人发送预先写好的邮件。不定位、不监听、不上传你的生活。',
    category: 'LifestyleApplication', os: 'iOS', image: '/images/areyouok.jpg', store: '6757640166',
    features: ['一键平安打卡', '可选超时时间', '打卡提醒', '紧急联系人邮箱设置', '自定义超时通知邮件', '不定位、不监听'],
    questions: [
      ['Are You OK 是什么应用？', 'Are You OK 是帮助独居用户与亲友保持联系的失联预警工具。填写紧急联系人邮箱后，点击打卡即可重新开始倒计时。'],
      ['没有按时打卡会怎样？', '超过设定时间仍未打卡时，联系人会收到你预先写好的邮件。可选择 12、16、24、48 或 72 小时的超时时间，并开启打卡提醒。'],
      ['Are You OK 会获取我的位置吗？', '不会。Are You OK 不定位、不监听，也不上传你的日常生活，只有在超时未打卡时才会发送通知邮件。'],
    ],
  },
  'staryi-go': {
    name: '星弈围棋', alternateName: 'StarYi Go',
    title: '星弈围棋 StarYi Go — iPhone 与 iPad 离线 AI 围棋对弈、闯关与拍照数子',
    metaTitle: '星弈围棋 StarYi Go — iPhone/iPad 离线 AI 围棋与拍照数子',
    metaDescription: '面向儿童与成人的离线围棋 App：内置 25K–5D 本地 AI、5–19 路棋盘、五大群岛死活闯关、离线拍照数子与家庭多档案，无广告。',
    description: '星弈围棋（StarYi Go）是一款面向儿童与成年人的 iPhone、iPad 离线围棋应用。内置 10 位从 25K 到 5D 的本地 AI 对手，支持 5 路到 19 路棋盘、趣味吃子棋、五大群岛死活手筋闯关、每日道场、定式训练、离线拍照数子、招式图鉴、SGF 棋谱复盘与家庭多档案。完全离线运行，无广告。',
    category: 'GameApplication', os: 'iOS, iPadOS', image: '/images/staryi-go-icon.png', store: '6742346503',
    features: ['10 位离线 AI 对手（25K 至 5D）', '5、7、9、13、19 路全尺寸棋盘', '标准围空对弈与趣味吃子棋', '五大群岛闯关、每日道场与错题本', '离线拍照识别棋盘与数子判胜负', '招式图鉴、棋谱书院与 SGF 复盘试下', '双人同屏面对面棋桌', '家庭多档案独立进度', '无广告、完全离线本地运行'],
    questions: [
      ['星弈围棋适合零基础或孩子吗？', '适合。应用内置 5 路启蒙营、趣味吃子棋、动态招式图鉴和循序渐进的星弈群岛闯关，孩子和零基础玩家也能从数气、打吃开始轻松入门。'],
      ['星弈围棋需要联网吗？', '不需要。AI 对弈、死活题闯关和拍照数子全部在 iPhone 和 iPad 本地离线运行，无需登录，也没有广告。'],
      ['拍照数子是怎么工作的？', '使用相机拍摄实体围棋棋盘，应用会在设备本地识别棋子位置并计算双方归属与胜负，照片不会上传到服务器。'],
      ['支持多人共用一台 iPad 吗？', '支持。你可以为家庭成员创建独立档案，每位棋手的闯关星数、招式图鉴和段位进度都会分开保存，也支持双人面对面同屏对弈。'],
    ],
  },
  nexlaunch: {
    name: 'NexLaunch', alternateName: 'NexLaunch macOS 26 Launchpad',
    title: 'NexLaunch — macOS 26 经典启动台 Launchpad 回归，开源永久免费',
    metaTitle: 'NexLaunch — macOS 26 经典启动台 Launchpad 替代，开源免费',
    metaDescription: '在 macOS 26 找回经典全屏启动台 Launchpad：支持文件夹分类、分页网格与更聪明的拼音/模糊搜索，完全离线本地运行，开源且永久免费。',
    description: 'NexLaunch 是一款开源、永久免费的 macOS 启动台工具，将经典的 Launchpad 全屏应用网格带回 macOS 26。支持自由拖拽整理文件夹、分页浏览、快捷键呼出与更聪明的实时搜索；完全在你的 Mac 本地离线运行，无广告、无第三方 SDK、不收集任何数据。',
    category: 'UtilitiesApplication', os: 'macOS', image: '/images/nexlaunch-icon.png', store: '',
    downloadUrl: 'https://github.com/youngxkk/NexLaunch', isFree: true,
    features: ['为 macOS 26 找回经典全屏 Launchpad', '拖拽创建与整理应用文件夹', '更聪明的实时应用搜索', '原生快捷键与触控板手势呼出', '完全离线本地运行，零网络请求', '开源项目，永久免费，无广告无追踪'],
    questions: [
      ['NexLaunch 是什么？', 'NexLaunch 是专为 macOS 26 打造的经典启动台（Launchpad）回归工具，保留熟悉的全屏网格与文件夹整理体验，同时提供更快的搜索。'],
      ['NexLaunch 收费吗？是否开源？', 'NexLaunch 完全开源且永久免费，源码和安装包均托管在 GitHub，没有内购、没有广告。'],
      ['NexLaunch 会联网或收集数据吗？', '不会。NexLaunch 100% 在你的 Mac 本地运行，不发起任何网络请求，也不包含任何第三方统计或广告 SDK。'],
    ],
  },
} as const;
export type ProductSlug = keyof typeof productSeo;

export type ProductMetadata = {
  name: string; alternateName: string; title: string; description: string;
  metaTitle?: string; metaDescription?: string;
  category: string; os: string; image: string; store: string;
  downloadUrl?: string; isFree?: boolean;
  features: readonly string[];
};
