// scripts/make-photos.py が src/assets/web/work/ に書き出した、作品詳細の写真（幅ごとの WebP）。
// 名前は元の写真のファイル名（src/assets/optimized/workdetail/msqe3.jpg → "msqe3"）。
// pages/WorkDetail.tsx だけが読む（トップの JS に 250 枚ぶんの URL を載せないため、photos.js と分けている）。
import { photoSet } from "./photos.js";

const work = photoSet(
  import.meta.glob("../assets/web/work/*.webp", { eager: true, query: "?url", import: "default" }),
  "src/assets/web/work/",
);

export const workPhotoSrcSet = work.srcSet;
export const workPhotoSrc = work.src;
export const workPhotoLargest = work.largest;
