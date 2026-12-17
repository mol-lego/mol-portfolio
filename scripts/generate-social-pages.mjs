import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { detailWorks, formatScale, workPath } from "../src/app/works.js";
import { AR_VIEWER_NAME, HOME_TITLE, SITE_NAME, pageTitle, workTitle } from "../src/app/titles.js";

const rootDir = resolve(".");
const distDir = resolve(rootDir, "dist");
const distIndexPath = resolve(distDir, "index.html");
const cnamePath = resolve(rootDir, "public", "CNAME");
const siteDomain = readFileSync(cnamePath, "utf8").trim();
const siteUrl = `https://${siteDomain}`;

const defaultDescription =
  "molのLEGO®︎作品をまとめています。写真や制作プロセスに加えて、ARを使って実物大で作品をご覧いただけます。";

// 本人のほかのページ（構造化データの sameAs。サイトのプロフィールの節と About から写した）
const profiles = [
  "https://x.com/mol_lego",
  "https://www.instagram.com/mol_lego",
  "https://note.com/mol_05",
];

const cardImage = {
  ogImageSource: "src/assets/card.png",
  ogImagePath: "/card.png",
  width: 1200,
  height: 630,
  imageType: "image/png",
};

// トップ（dist/index.html そのもの）。冒頭の写真の先読みを残し、サイトと作者の構造化データを入れる
const home = {
  path: "/",
  title: HOME_TITLE,
  description: defaultDescription,
  ...cardImage,
  imageAlt: HOME_TITLE,
  keepHeroPreload: true,
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: SITE_NAME,
        inLanguage: "ja",
        author: { "@id": `${siteUrl}/#mol` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#mol`,
        name: SITE_NAME,
        // 「mol」1 語は単位のモルや商船三井と重なるので、ほかと重ならない呼び名と、何をする人かを添える
        alternateName: ["mol_lego", "molbuild"],
        description: "LEGO® ブロックで作品を制作するビルダー",
        url: `${siteUrl}/about/`,
        sameAs: profiles,
      },
    ],
  },
};

const pages = [
  {
    path: "/about/",
    title: pageTitle("プロフィール"),
    description:
      "molのプロフィール、制作歴、展示会での活動記録を紹介しています。",
    ogImageSource: "src/assets/card.png",
    ogImagePath: "/card.png",
    width: 1200,
    height: 630,
    imageType: "image/png",
    imageAlt: pageTitle("プロフィール"),
  },
  {
    path: "/process/",
    title: pageTitle("制作プロセス"),
    description:
      "設計、パーツ購入、組み立て、展示まで、作品制作のプロセスを紹介しています。",
    ogImageSource: "src/assets/card.png",
    ogImagePath: "/card.png",
    width: 1200,
    height: 630,
    imageType: "image/png",
    imageAlt: pageTitle("制作プロセス"),
  },
  // サイト内のリンクは /ar-viewer（React のページ）。HTML がないと 404.html の転送になり、検索エンジンには 404 に見える
  {
    path: "/ar-viewer/",
    title: pageTitle(AR_VIEWER_NAME),
    description:
      "molのLEGO®︎作品を、スマートフォンのARで部屋に実物大で置いて見られます。作品を選んでタップしてください。",
    ...cardImage,
    imageAlt: pageTitle(AR_VIEWER_NAME),
  },
];

// 作品詳細ページの OGP は src/app/works.js から作る（画像は作品詳細の主画像）
const works = detailWorks.map((work) => {
  if (!work.main || !work.ogDescription) {
    throw new Error(`works.js の ${work.slug} に main と ogDescription がありません`);
  }
  return {
    slug: work.slug,
    oldId: work.oldId,
    path: `${workPath(work)}/`,
    title: workTitle(work),
    imageAlt: work.title,
    description: work.ogDescription,
    ogImageSource: fileURLToPath(work.main.src),
    ogImagePath: `/og/work-${work.slug}.jpg`,
    width: work.main.width,
    height: work.main.height,
    imageType: "image/jpeg",
    // 作品の構造化データ。作者は共同制作の作品があり作品ごとに確かめていないので書かない（サイトの作者は home に書いた）
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "VisualArtwork",
      name: work.title,
      alternateName: work.titleEn,
      description: work.ogDescription,
      artMedium: "LEGO® ブロック",
      dateCreated: String(work.year),
      size: formatScale(work),
      image: `${siteUrl}/og/work-${work.slug}.jpg`,
      url: `${siteUrl}${workPath(work)}/`,
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  };
});

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const replaceTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) {
    throw new Error(`Pattern not found: ${pattern}`);
  }

  return html.replace(pattern, replacement);
};

const buildPageHtml = (template, page) => {
  const pageUrl = `${siteUrl}${page.path}`;
  const title = page.title;
  const description = page.description || defaultDescription;
  const imageUrl = `${siteUrl}${page.ogImagePath}`;

  // トップの冒頭の写真の先読み（vite.config.ts の preloadHero）は、ほかのページでは要らない
  let html = page.keepHeroPreload
    ? template
    : replaceTag(template, /\s*<link [^>]*data-hero-preload[^>]*>/, "");
  if (page.jsonLd) {
    // </script> で終わらないよう < を逃がす
    const json = JSON.stringify(page.jsonLd).replaceAll("<", "\\u003c");
    html = replaceTag(html, /<\/head>/, `<script type="application/ld+json">${json}</script>\n  </head>`);
  }
  html = replaceTag(
    html,
    /<title>.*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${pageUrl}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${pageUrl}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${imageUrl}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:secure_url" content="${imageUrl}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:type" content="${page.imageType}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:width" content="${page.width}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:height" content="${page.height}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${imageUrl}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(page.imageAlt)}" />`,
  );

  return html;
};

// 各ページの本文を HTML に書き出す（src/entry-server.tsx を vite build --ssr で dist-ssr/ に書き出したもの）。
// 検索エンジンや SNS が JS を動かさずに本文を読めるようにするため。ブラウザ（src/main.tsx）は
// data-prerendered の道筋が今の道筋と同じときだけ、この HTML を引き継ぐ
const { render } = await import(pathToFileURL(resolve(rootDir, "dist-ssr", "entry-server.js")).href);

const withBody = async (html, path) =>
  replaceTag(
    html,
    /<div id="root"><\/div>/,
    `<div id="root" data-prerendered="${path}">${await render(path)}</div>`,
  );

const main = async () => {
  const template = readFileSync(distIndexPath, "utf8");
  const ogDir = resolve(distDir, "og");

  mkdirSync(ogDir, { recursive: true });

  for (const page of pages) {
    if (page.ogImageSource.startsWith("src/")) {
      cpSync(resolve(rootDir, page.ogImageSource), resolve(distDir, page.ogImagePath.slice(1)));
    }

    const pageDir = resolve(distDir, page.path.slice(1));
    mkdirSync(pageDir, { recursive: true });

    const pageHtml = await withBody(buildPageHtml(template, page), page.path);
    writeFileSync(resolve(pageDir, "index.html"), pageHtml);
  }

  for (const work of works) {
    cpSync(resolve(rootDir, work.ogImageSource), resolve(distDir, work.ogImagePath.slice(1)));

    const page = { ...work };
    const pageHtml = await withBody(buildPageHtml(template, page), page.path);
    const pageDir = resolve(distDir, page.path.slice(1));
    mkdirSync(pageDir, { recursive: true });
    writeFileSync(resolve(pageDir, "index.html"), pageHtml);

    // 2026-12 までの URL（/work/02/）。同じ OGP と canonical（今の URL）を持ち、開くとアプリが今の URL へ移す。
    // 本文は書き出さない（アプリは書き出した道筋と違うので作り直す）。JS を動かさない検索エンジンや SNS も
    // 今の URL へ移れるよう、すぐに移る meta refresh を置く（Google は恒久的な転送として扱う）
    if (work.oldId) {
      const oldDir = resolve(distDir, "work", work.oldId);
      mkdirSync(oldDir, { recursive: true });
      const refresh = `<meta http-equiv="refresh" content="0; url=${page.path}" />`;
      writeFileSync(
        resolve(oldDir, "index.html"),
        replaceTag(buildPageHtml(template, page), /<\/head>/, `  ${refresh}\n  </head>`),
      );
    }
  }

  // トップは dist/index.html を書き換える（ほかのページの元にしたあとで）
  writeFileSync(distIndexPath, await withBody(buildPageHtml(template, home), home.path));

  // 検索エンジン向け。ページを足したら pages か works.js に足せば、ここにも載る
  const urls = [home.path, ...pages.map((page) => page.path), ...works.map((work) => work.path)];
  writeFileSync(
    resolve(distDir, "sitemap.xml"),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`),
      "</urlset>",
      "",
    ].join("\n"),
  );
  writeFileSync(
    resolve(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
};

await main();
