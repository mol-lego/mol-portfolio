import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { HERO_PHOTO, HERO_SIZES } from "./src/app/hero.js";

const repositoryName = "mol-portfolio";
const defaultBasePath = `/${repositoryName}/`;

/**
 * 冒頭の写真を index.html で先読みする。何もしないと、JS を読み終えて画面を組むまで（遅い回線で 2 秒ほど）
 * 写真を読み始めない。書き出した写真（assets/msqe1-hero-<幅>-<ハッシュ>.webp）から srcset を組み、
 * Hero.tsx と同じ sizes で 1 枚だけを読ませる。
 * 作品などのページは scripts/generate-social-pages.mjs がこの index.html を写して作るので、
 * そこで data-hero-preload の行を外す。
 */
const preloadHero = (): Plugin => {
  let base = "/";
  return {
    name: "preload-hero",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        const pattern = new RegExp(`(?:^|/)${HERO_PHOTO}-(\\d+)-[\\w-]+\\.webp$`);
        const files = Object.values(ctx.bundle ?? {})
          .map((file) => ({ file: file.fileName, w: Number(pattern.exec(file.fileName)?.[1]) }))
          .filter((f) => f.w > 0)
          .sort((a, b) => a.w - b.w);
        if (files.length === 0) throw new Error(`preload-hero: ${HERO_PHOTO} の写真が書き出しにありません`);
        return [
          {
            tag: "link",
            injectTo: "head",
            attrs: {
              rel: "preload",
              as: "image",
              type: "image/webp",
              imagesrcset: files.map((f) => `${base}${f.file} ${f.w}w`).join(", "),
              imagesizes: HERO_SIZES,
              fetchpriority: "high",
              "data-hero-preload": true,
            },
          },
        ];
      },
    },
  };
};

export default defineConfig(({ command }) => ({
  base: command === "build"
    ? (process.env.VITE_BASE_PATH ?? defaultBasePath)
    : "/",
  plugins: [react(), tailwindcss(), preloadHero()],
  resolve: {
    alias: [],
  },
}));
