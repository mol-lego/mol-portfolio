import { getWork, getWorkByOldId } from "./works.js";

const basePath =
  import.meta.env.BASE_URL === "/"
    ? ""
    : import.meta.env.BASE_URL.replace(/\/$/, "");

const withBase = (path: string) => `${basePath}${path}`;

export const getAppPath = (path: string) => withBase(path);

// AR の静的ページのパスは works.js の ar。古い番号（/ar-experience/02）でも引ける
export const getARStaticPath = (slug: string) => {
  const path = (getWork(slug) ?? getWorkByOldId(slug))?.ar;
  return path ? withBase(path) : null;
};

export const getARStaticUrl = (slug: string, backTarget?: string) => {
  const path = getARStaticPath(slug);
  if (!path) {
    return null;
  }

  if (!backTarget) {
    return path;
  }

  return `${path}?back=${encodeURIComponent(backTarget)}`;
};
