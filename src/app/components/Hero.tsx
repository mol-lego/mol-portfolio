import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { photoSrc, photoSrcSet } from "../photos.js";
import { HERO_ALT, HERO_PHOTO, HERO_SIZES } from "../hero.js";
import { enterVars } from "./Reveal";
import { getWorkBySlug } from "../works.js";

// 冒頭の写真の作品
const HERO_WORK = getWorkBySlug("qe");

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  // 文字はすぐに登場させ、写真は読み込みが終わってからフェードインする（className の enter と enter-loaded。
  // どちらも CSS で動き、JS の起動を待たない。components/Reveal.tsx）。
  // 写真は読み終えたらすぐに出す。遅らせると、スマホで下に覗く大型作品の写真が先に出る（2026-12-18 本人）

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "25%"],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, 0],
  );

  return (
    <section ref={containerRef} className="w-full relative">
      {/* --- Mobile Editorial Layout --- */}
      {/* スマホで見る人はせっかちなので、最初の画面の下に次の節（大型作品）が少し覗く高さにする */}
      <div className="md:hidden w-full flex flex-col bg-transparent px-6 pt-16 pb-10">
        <div
          className="enter flex flex-col"
          style={enterVars({ duration: 1, ease: "ease-out" })}
        >
          <h1 className="font-['Inter',_sans-serif] text-[3.5rem] font-medium leading-none tracking-[0.04em] text-stone-900 ml-[-2px]">
            mol
          </h1>
          <p className="font-['Inter',_sans-serif] text-lg mt-3 text-stone-800">
            LEGO<sup>&reg;</sup>作品集
          </p>
        </div>

        {/* 出だしの速い緩急（既定）で、読み終えたらすぐに見えるようにする。下にのぞく大型作品の写真は、
            これが出始めてから 0.4 秒あとに出る（index.html の AFTER_PHOTO） */}
        <figure
          className="enter-loaded w-full flex flex-col pt-10"
          style={enterVars({ y: 0, duration: 1.2 })}
        >
          <div className="w-full flex items-center justify-center overflow-hidden bg-stone-100/50">
              <img
                src={photoSrc(HERO_PHOTO)}
                srcSet={photoSrcSet(HERO_PHOTO)}
                sizes={HERO_SIZES}
                width={1400}
                height={933}
              alt={HERO_ALT}
              className="w-full h-auto block"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-2 border-l border-stone-200 py-1 pl-3">
            <span className="font-['Noto_Serif_JP',_serif] text-sm font-medium text-stone-800">
              {HERO_WORK.title}
            </span>
            <span className="font-['Inter',_sans-serif] text-[10px] text-stone-500">
              {HERO_WORK.titleEn} — {HERO_WORK.year}
            </span>
          </figcaption>
        </figure>
      </div>

      {/* --- Desktop Editorial Layout --- */}
      <div className="hidden w-full max-w-[1400px] mx-auto flex-col px-12 pt-16 h-auto min-h-[90vh] pb-16 md:flex">
        <div
          className="enter flex flex-col shrink-0 mb-16"
          style={enterVars({ duration: 1, ease: "ease-out" })}
        >
          <h1 className="font-['Inter',_sans-serif] text-[7rem] lg:text-[9rem] font-medium leading-none tracking-[0.04em] text-stone-900 -ml-2">
            mol
          </h1>
          <p className="font-['Inter',_sans-serif] text-xl lg:text-2xl mt-6 text-stone-800">
            LEGO<sup>&reg;</sup>作品集
          </p>
        </div>

        <figure
          className="enter-loaded w-full flex flex-col"
          style={enterVars({ y: 40, duration: 1.2 })}
        >
          <div className="w-full aspect-[21/9] lg:aspect-[16/7] overflow-hidden bg-stone-100 relative shadow-sm group">
            <motion.div
              style={{ y }}
              className="absolute inset-0 w-full h-[120%] -top-[10%]"
            >
              <img
                src={photoSrc(HERO_PHOTO)}
                srcSet={photoSrcSet(HERO_PHOTO)}
                sizes={HERO_SIZES}
                alt={HERO_ALT}
                className="w-full h-full object-cover object-[center_40%] transition-transform duration-[2s] ease-out group-hover:scale-105"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </motion.div>
          </div>
          
          <figcaption className="mt-8 flex justify-between items-end shrink-0">
            <div className="flex flex-col gap-2 border-l border-stone-200 pl-4 py-1">
              <span className="font-['Noto_Serif_JP',_serif] text-base lg:text-lg font-medium text-stone-800">
                {HERO_WORK.title}
              </span>
              <span className="font-['Inter',_sans-serif] text-xs lg:text-sm text-stone-500">
                {HERO_WORK.titleEn} — {HERO_WORK.year}
              </span>
            </div>
            
            <div className="flex flex-col items-center gap-3 pr-2">
              <div className="w-[1px] h-12 bg-stone-200 overflow-hidden relative">
                <div className="scroll-line w-full h-1/2 bg-stone-400 absolute top-0" />
              </div>
              <span className="text-stone-500 font-['Inter',_sans-serif] text-[10px]">
                Scroll
              </span>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
