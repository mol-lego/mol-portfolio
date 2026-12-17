// 冒頭の写真。Hero.tsx と、index.html で先読みする vite.config.ts の preloadHero の両方が読む
// （両方の値がずれると、先読みした写真と表示する写真が別のものになり、2 枚読むことになる）

/** src/assets/web/ の写真の名前（scripts/make-photos.py） */
export const HERO_PHOTO = "msqe1-hero";

/** 写真の表示幅。スマホは左右の余白 24px ずつ、PC は 48px ずつで、最大 1400px の枠に入る */
export const HERO_SIZES =
  "(min-width: 1400px) 1304px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)";

/** 写真の説明（画像検索と読み上げに使われる） */
export const HERO_ALT = "展示中のクイーンエリザベス号";
