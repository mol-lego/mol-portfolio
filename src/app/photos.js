// scripts/make-photos.py が src/assets/web/ に書き出した、幅ごとの WebP の写真（トップで使うもの）。
// img の srcSet に「<URL> <幅>w, …」を渡し、sizes と画素密度に合う 1 枚だけを読ませる。
// 作品詳細の写真（src/assets/web/work/）は workPhotos.js（作品詳細のページを開いたときだけ読む）。

/**
 * import.meta.glob の結果（パス → URL）から、写真を名前で引く関数を作る
 * @param {Record<string, unknown>} files
 * @param {string} where 見つからないときに案内する置き場
 */
export const photoSet = (files, where) => {
  /** @type {Record<string, { url: string, w: number }[]>} 名前 → 幅の小さい順 */
  const photos = {};
  for (const [path, url] of Object.entries(files)) {
    const m = /\/([^/]+)-(\d+)\.webp$/.exec(path);
    if (!m) continue;
    (photos[m[1]] ??= []).push({ url: /** @type {string} */ (url), w: Number(m[2]) });
  }
  for (const list of Object.values(photos)) list.sort((a, b) => a.w - b.w);

  /** @param {string} name */
  const get = (name) => {
    const list = photos[name];
    if (!list) throw new Error(`${where} に ${name} の写真がありません（scripts/make-photos.py）`);
    return list;
  };

  return {
    /** @param {string} name 例 "venice1-card"。「<URL> <幅>w, …」 */
    srcSet: (name) => get(name).map((p) => `${p.url} ${p.w}w`).join(", "),
    /** @param {string} name srcset を使わないときの src。小さい方から 2 番目（なければいちばん小さいもの） */
    src: (name) => {
      const list = get(name);
      return (list[1] ?? list[0]).url;
    },
    /** @param {string} name いちばん大きい 1 枚（拡大表示） */
    largest: (name) => get(name).at(-1).url,
  };
};

const top = photoSet(
  import.meta.glob("../assets/web/*.webp", { eager: true, query: "?url", import: "default" }),
  "src/assets/web/",
);

export const photoSrcSet = top.srcSet;
export const photoSrc = top.src;
