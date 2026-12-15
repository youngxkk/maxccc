import type { Locale } from "../../i18n/site";
import { sharedDictionary } from "../../i18n/dictionaries";

const summaries: Record<string, Record<string,string>> = {
  "zh-CN": {
    sy_desc: "和离线 AI 对弈，挑战死活题，拍照数子",
    np_desc: "搜索剪贴板历史，跨设备同步常用内容",
    app1_desc: "用密码保护私密照片和文件，也能锁定 App",
    app4_desc: "超过 5 万张高清壁纸，每日更新精选",
    app3_desc: "看图、听发音、玩配对，适合 3–10 岁孩子学英语",
    app2_desc: "一键报平安，超时未打卡自动发邮件给联系人",
    transnap_desc: "复制文字，打开菜单栏即可翻译，支持离线使用",
    nexlaunch_desc: "在 macOS 26 找回经典启动台，支持拼音搜索",
  },
  "zh-TW": {
    sy_desc: "和離線 AI 對弈，挑戰死活題，拍照數子",
    np_desc: "搜尋剪貼簿歷史，跨裝置同步常用內容",
    app1_desc: "用密碼保護私密照片和檔案，也能鎖定 App",
    app4_desc: "超過 5 萬張高畫質桌布，每日更新精選",
    app3_desc: "看圖、聽發音、玩配對，適合 3–10 歲孩子學英語",
    app2_desc: "一鍵報平安，逾時未打卡自動寄信給聯絡人",
    transnap_desc: "複製文字，打開選單列即可翻譯，支援離線使用",
    nexlaunch_desc: "在 macOS 26 找回經典啟動台，支援拼音搜尋",
  },
  en: {
    sy_desc: "Play Go against offline AI, solve puzzles and score a board from a photo.",
    np_desc: "Search clipboard history and sync clips across devices.",
    app1_desc: "Protect private photos and files with a passcode and lock selected apps.",
    app4_desc: "Over 50,000 HD wallpapers with fresh picks every day.",
    app3_desc: "Kids aged 3–10 learn English by matching pictures, sounds and words.",
    app2_desc: "Check in with a tap. Miss a check-in and your contact gets an email.",
    transnap_desc: "Translate copied text from the menu bar, even offline.",
    nexlaunch_desc: "Bring classic Launchpad back to macOS 26 with folders and smarter search.",
  },
};

export function summary(locale: Locale, key: string) {
  const copy = sharedDictionary[locale];
  const text = summaries[locale]?.[key] ?? copy[key as keyof typeof copy];
  return key === "app4_desc" ? text.replace(/10(?=[., ]?000)/, "50") : text;
}
