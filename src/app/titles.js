// @ts-check
// ページのタイトル。画面の document.title（useDocumentTitle）と、ビルドで書き出す HTML の <title>・og:title
// （scripts/generate-social-pages.mjs、index.html）の両方がここから読む。
// 検索結果では左側が目に入るので、ページの中身（作品名など）を先に、サイト名を後に置く。
// 作品のページには「レゴ®」を入れる（作品名だけでは何の作品か検索で分からないため。2026-12-18）
//
// 「LEGO®」と「レゴ®」は場所で使い分け、同じ場所に並べない（2026-12-18、本人）:
// - タイトル（検索結果の見出し・ブラウザのタブ・SNS の見出し）は「レゴ®」。日本語で探す人が打つ言葉に合わせる。
//   「mol」1 語は単位のモルや商船三井と重なるので、「mol レゴ」や「作品名 レゴ」で見つかるようにする
// - 画面の本文・説明文（description）・構造化データは「LEGO®」

export const SITE_NAME = "mol";

/** トップ。index.html の <title> と og:title も同じ文字にする */
export const HOME_TITLE = "mol｜レゴ®作品集";

/** @param {string} name 例 "プロフィール" */
export const pageTitle = (name) => `${name}｜${SITE_NAME}`;

/**
 * 作品名の後ろにサイト名として「mol レゴ®作品集」を置く（「mol のレゴ®作品」は説明書きのようで野暮ったい、と本人。2026-12-18）
 * @param {{ title: string }} work
 */
export const workTitle = (work) => `${work.title}｜${SITE_NAME} レゴ®作品集`;

/** AR ビューア（作品を選んで AR で見るページ）の名前 */
export const AR_VIEWER_NAME = "AR で作品を実物大で見る";
