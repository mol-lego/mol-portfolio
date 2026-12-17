import React from "react";
import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { motion } from "motion/react";
import { useDocumentTitle } from "../useDocumentTitle";
import { pageTitle } from "../titles.js";

type ErrorStateProps = {
  code: string;
  title: string;
  message: string;
};

const ErrorState = ({ code, title, message }: ErrorStateProps) => {
  useDocumentTitle(pageTitle(String(code)));

  return (
    <main className="w-full bg-white pb-32 pt-24 md:pt-32">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 mb-16 md:mb-24">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <span className="font-['Noto_Serif_JP',_serif] text-[10px] md:text-xs text-stone-500 group-hover:text-stone-900 transition-colors">
            ← トップへ
          </span>
        </Link>
      </div>

      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 border-t border-stone-200 pt-10 md:grid-cols-[180px_minmax(0,1fr)] md:gap-20 md:pt-14"
        >
          <div className="flex flex-col gap-2">
            <span className="font-['Inter',_sans-serif] text-5xl md:text-7xl font-light text-stone-500">
              {code}
            </span>
          </div>

          <div className="flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-4 md:gap-6">
              <h1 className="font-['Noto_Serif_JP',_serif] text-3xl md:text-5xl text-stone-900 leading-tight">
                {title}
              </h1>
              <p className="max-w-2xl font-['Noto_Serif_JP',_serif] text-sm md:text-base text-stone-600 leading-loose">
                {message}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-stone-100 pt-8 md:flex-row md:items-center md:gap-10">
              <Link
                to="/"
                className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                トップ
              </Link>
              <Link
                to="/about"
                className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                プロフィール
              </Link>
              <Link
                to="/process"
                className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                制作プロセス
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export const NotFoundPage = () => {
  return (
    <ErrorState
      code="404"
      title="お探しのページは見つかりませんでした。"
      message="URL が変更されたか、リンク先が削除されている可能性があります。トップページから作品一覧へお戻りください。"
    />
  );
};

export const RouteErrorPage = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return <NotFoundPage />;
    }

    return (
      <ErrorState
        code={String(error.status)}
        title="ページの表示中に問題が発生しました。"
        message={error.statusText || "時間をおいて再度お試しください。"}
      />
    );
  }

  const message =
    error instanceof Error
      ? error.message
      : "ページの表示中に予期しないエラーが発生しました。";

  return (
    <ErrorState
      code="Error"
      title="ページの表示中に問題が発生しました。"
      message={message}
    />
  );
};
