import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, matchRoutes } from "react-router";
import App from "./app/App.tsx";
import { basename, routes } from "./app/routes";
import "./styles/index.css";

// ビルドで書き出した HTML（scripts/generate-social-pages.mjs と src/entry-server.tsx）には、
// 書き出したページの道筋が #root の data-prerendered に入っている。
// 今の道筋と同じなら、その HTML を引き継いで動かす（hydrate）。違えば（404.html から転送されたページなど）作り直す。
const container = document.getElementById("root")!;
const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
const prerendered = container.dataset.prerendered;
const canHydrate =
  prerendered !== undefined && withSlash(prerendered) === withSlash(window.location.pathname);

const start = async () => {
  if (canHydrate) {
    // 後から読み込むページ（作品詳細など）は、引き継ぐ前に読み込んでおく。読み込み中の空の画面で引き継ぐと、
    // 書き出した HTML と食い違う
    const matches = matchRoutes(routes, window.location, basename) ?? [];
    await Promise.all(
      matches
        .filter((match) => match.route.lazy)
        .map(async (match) => {
          const loaded = await (match.route.lazy as () => Promise<object>)();
          Object.assign(match.route, { ...loaded, lazy: undefined });
        }),
    );
  }

  const router = createBrowserRouter(routes, { basename });
  if (canHydrate) {
    hydrateRoot(container, <App router={router} />);
  } else {
    container.replaceChildren();
    createRoot(container).render(<App router={router} />);
  }
};

start();
