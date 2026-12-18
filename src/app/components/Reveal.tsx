import React, { createElement } from "react";

/**
 * 登場のアニメーション（不透明度と位置）。動きは CSS（src/styles/theme.css の .enter 系）、始める合図は
 * index.html の <script> が出す。ここでは class と値（CSS の変数）を渡すだけで、React は合図に関わらない。
 *
 * JS（motion）で毎コマ位置を計算すると、読み込み直後の処理（JS の起動、フォントが届くたびの組み直し）と
 * 重なったときにコマが飛ぶ。また、書き出した HTML は JS の本体が起動するまで透明のままになる。
 * そのため CSS と小さな <script> にしている（2026-12-18）。
 *
 * - className="enter"：表示と同時に始める（その文字のフォントが届いてから。html の data-enter-ready）
 * - className="enter-loaded"：中の写真を読み終えたら始める（data-loaded）
 * - <Reveal>：画面に入ったら始める（className="enter-inview" と data-shown）
 */
type EnterOptions = {
  /** 下からの移動量 px（既定 20） */
  y?: number;
  /** 始まりの大きさ（既定 1） */
  scale?: number;
  /** 秒（既定 0） */
  delay?: number;
  /** 秒（既定 0.8） */
  duration?: number;
  /** CSS の緩急（既定 cubic-bezier(0.16, 1, 0.3, 1)） */
  ease?: string;
};

/** 既定と違う値だけを、要素の style に渡す CSS の変数にする */
export const enterVars = ({ y, scale, delay, duration, ease }: EnterOptions): React.CSSProperties => {
  const vars: Record<string, string> = {};
  if (y !== undefined) vars["--enter-y"] = `${y}px`;
  if (scale !== undefined) vars["--enter-scale"] = String(scale);
  if (delay) vars["--enter-delay"] = `${delay}s`;
  if (duration !== undefined) vars["--enter-duration"] = `${duration}s`;
  if (ease !== undefined) vars["--enter-ease"] = ease;
  return vars as React.CSSProperties;
};

type RevealProps = EnterOptions & {
  /** 要素の種類（既定 div） */
  as?: React.ElementType;
  /** 画面に入ったとみなす範囲を広げる量（IntersectionObserver の rootMargin。既定 0px） */
  margin?: string;
  /** ページの冒頭の写真（.enter-loaded）が出るまで待つ。冒頭の写真のすぐ下に見える要素に付ける */
  afterPhoto?: boolean;
} & React.AllHTMLAttributes<HTMLElement>;

/** 画面に入ったら 1 度だけ登場する要素 */
export const Reveal = ({
  as = "div",
  y,
  scale,
  delay,
  duration,
  ease,
  margin,
  afterPhoto,
  className = "",
  style,
  ...rest
}: RevealProps) =>
  createElement(as, {
    ...rest,
    className: `enter-inview ${className}`,
    style: { ...enterVars({ y, scale, delay, duration, ease }), ...style },
    "data-enter-margin": margin,
    "data-enter-after-photo": afterPhoto ? "" : undefined,
  });
