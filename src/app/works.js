// @ts-check
/**
 * 作品データ（全8作品）
 *
 * 作品の名前・英題・完成年・寸法・ピース数・トップの写真と説明・作品詳細の主画像・AR のページは
 * ここだけに書く。Header・トップの各節・作品詳細・About・AR ビューア・OGP の生成
 * （scripts/generate-social-pages.mjs）は、このファイルから読む。
 *
 * ブラウザ（Vite）と Node（ビルド後の OGP 生成）の両方から読むため、JSDoc の型を付けた
 * JavaScript で書く。画像は new URL("…", import.meta.url) で指す。Vite はビルド時に公開用の URL に
 * 置き換え、Node ではファイルの場所（file:// の URL）になる。new URL の第1引数は文字列のまま書く
 * （Vite が置き換えられるのは文字列のときだけ）。
 */

/**
 * @typedef {object} WorkImage
 * @property {string} photo    写真の名前。src/assets/web/<photo>-<幅>.webp（scripts/make-photos.py が書き出す）。
 *                             URL への変換は src/app/photos.js（Vite でしか読めないため、ここでは名前だけ持つ）
 */

/**
 * @typedef {object} MainImage
 * @property {string} photo    ページに出す写真の名前。src/assets/web/work/<photo>-<幅>.webp（scripts/make-photos.py）。
 *                             URL への変換は src/app/workPhotos.js
 * @property {string} src      元の JPEG。OGP の画像（SNS は WebP を読めないことがある）
 * @property {number} width    px（OGP の og:image:width）
 * @property {number} height   px（OGP の og:image:height）
 */

/**
 * @typedef {object} Work
 * @property {string} id        ページに出す番号（No. 01）。完成順。次の作品（郊外の家）は 09
 * @property {string} slug      作品を指す名前。作品詳細の URL（/work/venice）と renders.js のキー
 * @property {string} [oldId]   2026-12 まで URL に使っていた番号（/work/02）。古いリンクを今の URL へ移すためだけに使う
 * @property {string} title     作品名
 * @property {string} titleEn   英題
 * @property {number} year      完成年
 * @property {string} size      寸法（例 "全長3m"、"1m四方"、"8cm"）
 * @property {number} pieces    ピース数
 * @property {"large" | "small"} group トップの節（大型作品・小さな作品）
 * @property {string} summary   トップの説明
 * @property {WorkImage} card   トップの写真
 * @property {boolean} detail   作品詳細ページがあるか（中身は pages/WorkDetail.tsx）
 * @property {MainImage} [main] 作品詳細の主画像。OGP の画像にも使う
 * @property {string} [ar]      AR の静的ページ（public/ 以下）
 * @property {string} [ogDescription] 作品詳細ページの OGP の説明文
 */

/** @type {Work[]} */
export const works = [
  {
    id: "01",
    slug: "qe",
    oldId: "01",
    title: "クイーンエリザベス号",
    titleEn: "MS Queen Elizabeth",
    year: 2019,
    size: "全長3m",
    pieces: 35000,
    group: "large",
    summary:
      "初めて制作した大型作品です。設計、組み立てに1年を費やしました。灘校レゴ同好会時代の作品です。",
    card: { photo: "msqe2-card" },
    detail: true,
    main: {
      photo: "msqe1",
      src: new URL("../assets/optimized/workdetail/msqe1.jpg", import.meta.url).href,
      width: 1800,
      height: 1200,
    },
    ar: "/ar/qe/index.html",
    ogDescription:
      "世界有数の豪華客船「クイーンエリザベス号」を1/100スケールで再現した大型LEGO®︎作品。",
  },
  {
    id: "08",
    slug: "venice",
    oldId: "02",
    title: "ヴェネツィア",
    titleEn: "Venice",
    year: 2025,
    size: "1m四方",
    pieces: 50000,
    group: "large",
    summary:
      "灘校レゴ同好会OB、現東大レゴ部の4人での合作。360度どこから見ても魅力的な作品を目指して制作しました。",
    card: { photo: "venice1-card" },
    detail: true,
    main: {
      photo: "venice1",
      src: new URL("../assets/optimized/workdetail/venice1.jpg", import.meta.url).href,
      width: 1800,
      height: 1200,
    },
    ar: "/ar/venice/index.html",
    ogDescription:
      "イタリア北部に浮かぶヴェネツィアの街並みをLEGO®︎で再現したミニフィグスケールの共同制作作品。",
  },
  {
    id: "03",
    slug: "yasaka",
    oldId: "03",
    title: "八坂神社 西楼門",
    titleEn: "Yasaka Shrine West Gate", // 本人確認済み（2026-10-03）
    year: 2020,
    // 設計データ（Stud.io の「八坂 Full-2.io」）の部品の形状から実測した外接直方体（2026-10-03）:
    // 幅 233.6 × 奥行 85.1 × 高さ 65.4 cm（1 LDU = 0.4 mm）。全幅は門を正面から見た左右で、両脇の翼廊を含む
    size: "全幅2.3m",
    pieces: 52000, // 本人確認済み（2026-10-03）
    group: "large",
    summary:
      "京都・祇園の象徴的な存在ともいえ、四条通に面するこの楼門は特に目を引きます。灘校レゴ同好会時代の作品です。",
    card: { photo: "yasaka3-card" },
    detail: true,
    main: {
      photo: "yasaka1",
      src: new URL("../assets/optimized/workdetail/yasaka1.jpg", import.meta.url).href,
      width: 1800,
      height: 1199,
    },
    ar: "/ar/yasaka/index.html",
    ogDescription:
      "京都・祇園の八坂神社 西楼門を52,000ピースのLEGO®︎ブロックで再現した大型作品。",
  },
  {
    id: "02",
    slug: "hawaii",
    oldId: "04",
    title: "ハワイ火山国立公園",
    titleEn: "Hawaii Volcanoes National Park", // 本人確認済み（2026-10-03）
    year: 2020, // 本人確認済み（2026-10-03）
    size: "直径1m",
    pieces: 10000,
    group: "large",
    summary:
      "ハワイ諸島の火山を再現した作品です。初めてご依頼をいただいて制作した作品で、中には電飾を施しました。「『レゴ®ブロック』で作った世界遺産展」に参加しました。",
    card: { photo: "hawaii1-card" },
    detail: true,
    main: {
      photo: "hawaii2",
      src: new URL("../assets/optimized/workdetail/hawaii2.jpg", import.meta.url).href,
      width: 1800,
      height: 1200,
    },
    ar: "/ar/hawaii/index.html",
    ogDescription: "世界遺産・ハワイ火山国立公園をLEGO®︎ブロックで再現したジオラマ作品。",
  },
  {
    id: "05",
    slug: "bed",
    title: "病院のベッド",
    titleEn: "Hospital Bed",
    year: 2025,
    size: "8cm",
    pieces: 127,
    group: "small",
    summary:
      "味気ない入院生活もレゴの世界なら楽しくなるかな？と思って作りました。5年ぶりに公開した復帰作です。",
    card: { photo: "hospital-card" },
    detail: false,
  },
  {
    id: "06",
    slug: "overpass",
    title: "歩道橋とタクシー",
    titleEn: "Overpass & Taxi",
    year: 2025,
    size: "8cm",
    pieces: 255,
    group: "small",
    summary:
      "どこにでもありそうな何気ない風景です。見る人によって想像する時間帯が変わりそうです。",
    card: { photo: "overpass-card" },
    detail: false,
  },
  {
    id: "04",
    slug: "castle",
    title: "小さなお城",
    titleEn: "Mini Castle",
    year: 2021,
    size: "8cm",
    pieces: 202,
    group: "small",
    summary:
      "特にモデルはありませんが、関西人なので姫路城と大阪城を無意識に思い出していたかもしれません。活動休止中の作品なのでこれまで未公開でした。大学4年間で唯一の作品です。",
    card: { photo: "castle-card" },
    detail: false,
  },
  {
    id: "07",
    slug: "house",
    title: "夢の家",
    titleEn: "Dream House",
    year: 2025,
    size: "40cm",
    pieces: 2300,
    group: "small",
    summary:
      "お花に囲まれたお庭でアフターヌーンティをしたい……　という思いで作りました。",
    card: { photo: "dreamhouse-card" },
    detail: false,
  },
];

/** @param {string | undefined} slug */
export const getWork = (slug) => works.find((work) => work.slug === slug);

/** @param {string | undefined} oldId 2026-12 までの URL の番号（例 "02"） */
export const getWorkByOldId = (oldId) =>
  oldId ? works.find((work) => work.oldId === oldId) : undefined;

/** @param {Work} work 作品詳細の URL。例: "/work/venice" */
export const workPath = (work) => `/work/${work.slug}`;

/** @param {string} slug */
export const getWorkBySlug = (slug) => {
  const work = works.find((item) => item.slug === slug);
  if (!work) throw new Error(`works.js に ${slug} がありません`);
  return work;
};

/** @param {Work["group"]} group */
export const worksInGroup = (group) => works.filter((work) => work.group === group);

/** 作品詳細ページのある作品（Header の Works、作品詳細の前後、OGP） */
export const detailWorks = works.filter((work) => work.detail);

/** AR で見られる作品（AR ビューア） */
export const arWorks = works.filter((work) => Boolean(work.ar));

/** @param {number} count 例: 35000 → "35,000" */
export const formatCount = (count) => count.toLocaleString("en-US");

/** @param {Work} work トップの表記。例: "35,000ピース"、"127ピース"（「約」は付けない。2026-12-18 本人） */
export const formatPieces = (work) => `${formatCount(work.pieces)}ピース`;

/** @param {Work} work 万を単位にした表記。例: 35000 → "3.5万ピース" */
export const formatPiecesInMan = (work) => `${work.pieces / 10000}万ピース`;

/** @param {Work} work トップの Scale の欄。例: "全長3m / 35,000ピース" */
export const formatScale = (work) => `${work.size} / ${formatPieces(work)}`;

/** 小さな作品の寸法の範囲。cm で書いた寸法から求める。例: "8〜40cm" */
export const smallWorksSizeRange = () => {
  const sizes = worksInGroup("small")
    .map((work) => /^(\d+(?:\.\d+)?)cm$/.exec(work.size))
    .filter((match) => match !== null)
    .map((match) => Number(match[1]));
  return `${Math.min(...sizes)}〜${Math.max(...sizes)}cm`;
};
