/** Icon plus name for the apps these studio pages actually cover. */
const item = (href: string, src: string, name: string) =>
  `<li><a href="${href}"><img src="${src}" width="36" height="36" alt="" /><span>${name}</span></a></li>`;

const icons = {
  go: "/images/staryi-go-icon.png",
  paste: "/images/nexpaste-icon.png",
  invsi: "/images/invis.webp",
  pixie: "/images/pixie.webp",
  pine: "/images/pinaappleenglish.webp"
};

export const appRoster = {
  "zh-CN": `<ul class="app-logos">${[
    item("/nexpaste/", icons.paste, "NexPaste"),
    item("/invsi/", icons.invsi, "invsi"),
    item("/pixie-wallpaper/", icons.pixie, "精灵壁纸"),
    item("/staryi-go/", icons.go, "星弈围棋"),
    item("/pineapple-english/", icons.pine, "菠萝英语")
  ].join("")}</ul>`,
  "zh-TW": `<ul class="app-logos">${[
    item("/nexpaste/", icons.paste, "NexPaste"),
    item("/invsi/", icons.invsi, "invsi"),
    item("/pixie-wallpaper/", icons.pixie, "精靈桌布"),
    item("/staryi-go/", icons.go, "星弈圍棋"),
    item("/pineapple-english/", icons.pine, "鳳梨英語")
  ].join("")}</ul>`,
  en: `<ul class="app-logos">${[
    item("/nexpaste/", icons.paste, "NexPaste"),
    item("/invsi/", icons.invsi, "invsi"),
    item("/pixie-wallpaper/", icons.pixie, "Pixie Wallpaper"),
    item("/staryi-go/", icons.go, "StarYi Go"),
    item("/pineapple-english/", icons.pine, "Pineapple English")
  ].join("")}</ul>`
} as const;
