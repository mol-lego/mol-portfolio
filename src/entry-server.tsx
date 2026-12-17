// ビルドのときに、ページを HTML に書き出すための入口（ブラウザでは使わない）。
// package.json の build で `vite build --ssr src/entry-server.tsx --outDir dist-ssr` として書き出し、
// scripts/generate-social-pages.mjs が render(道筋) を呼んで、各ページの #root に入れる。
// 検索エンジンや SNS が JS を動かさずに本文を読めるようにするため（2026-12-18）。
import React from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { basename, routes } from "./app/routes";

/** @param path 例 "/work/02/"（basename を除いた道筋） */
export const render = async (path: string) => {
  const handler = createStaticHandler(routes, { basename });
  const url = `https://prerender.invalid${basename.replace(/\/$/, "")}${path}`;
  const context = await handler.query(new Request(url));
  if (context instanceof Response) throw new Error(`${path} は転送を返した（${context.status}）`);
  if (context.statusCode !== 200) throw new Error(`${path} は ${context.statusCode} を返した`);
  const router = createStaticRouter(handler.dataRoutes, context);
  // ページは読み込み（loader）を使っていないので、ルーターの状態を受け渡す <script> は出さない
  // （出すと #root の中に余分な要素ができ、ブラウザで引き継ぐときに食い違う）
  return renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />);
};
