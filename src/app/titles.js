// @ts-check
// ページのタイトル。画面の document.title（useDocumentTitle）と、ビルドで書き出す HTML の <title>・og:title
// （scripts/generate-social-pages.mjs、index.html）の両方がここから読む。
// 検索結果では左側が目に入るので、ページの中身（作品名など）を先に、サイト名を後に置く。
// 作品のページには「LEGO®」を入れる（作品名だけでは何の作品か検索で分からないため。2026-12-18）

export const SITE_NAME = "mol";

/** トップ。index.html の <title> と og:title も同じ文字にする */
export const HOME_TITLE = "mol｜LEGO® 作品集";

/** @param {string} name 例 "プロフィール" */
export const pageTitle = (name) => `${name}｜${SITE_NAME}`;

/** @param {{ title: string }} work */
export const workTitle = (work) => `${work.title}｜${SITE_NAME} の LEGO® 作品`;

/** AR ビューア（作品を選んで AR で見るページ）の名前 */
export const AR_VIEWER_NAME = "AR で作品を実物大で見る";
