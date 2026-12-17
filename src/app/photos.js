// scripts/make-photos.py が src/assets/web/ に書き出した、幅ごとの WebP の写真。
// img の srcSet に「<URL> <幅>w, …」を渡し、sizes と画素密度に合う 1 枚だけを読ませる。

const files = import.meta.glob("../assets/web/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/** @type {Record<string, { url: string, w: number }[]>} 名前 → 幅の小さい順 */
const photos = {};
for (const [path, url] of Object.entries(files)) {
  const m = /\/([^/]+)-(\d+)\.webp$/.exec(path);
  if (!m) continue;
  (photos[m[1]] ??= []).push({ url: /** @type {string} */ (url), w: Number(m[2]) });
}
for (const list of Object.values(photos)) list.sort((a, b) => a.w - b.w);

const get = (name) => {
  const list = photos[name];
  if (!list) throw new Error(`src/assets/web/ に ${name} の写真がありません（scripts/make-photos.py）`);
  return list;
};

/** @param {string} name 例 "venice1-card" */
export const photoSrcSet = (name) => get(name).map((p) => `${p.url} ${p.w}w`).join(", ");

/** srcset を使わないときの src。小さい方から 2 番目（なければいちばん小さいもの） */
export const photoSrc = (name) => {
  const list = get(name);
  return (list[1] ?? list[0]).url;
};
