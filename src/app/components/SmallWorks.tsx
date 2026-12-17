import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { formatScale, smallWorksSizeRange, worksInGroup } from '../works.js';
import { photoSrc, photoSrcSet } from '../photos.js';
import { SectionHeading } from './SectionHeading';

// 写真の縦横比と、格子の中の幅・ずらし（slug ごと）
const LAYOUT: Record<string, { aspect: string; colSpan: string; offset?: string }> = {
  bed: { aspect: "aspect-square", colSpan: "md:col-span-5" },
  overpass: { aspect: "aspect-[3/4]", colSpan: "md:col-span-4", offset: "md:mt-24" },
  castle: { aspect: "aspect-square", colSpan: "md:col-span-4", offset: "md:-mt-12" },
  house: { aspect: "aspect-[4/3]", colSpan: "md:col-span-5", offset: "md:mt-40" },
};

const SMALL_WORKS = worksInGroup('small').map((work) => ({ ...work, ...LAYOUT[work.slug] }));

export const SmallWorks = () => {
  const [expandedImage, setExpandedImage] = useState<{
    photo: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!expandedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedImage(null);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expandedImage]);

  return (
    <>
      <section className="px-6 md:px-12 w-full max-w-[1400px] mx-auto py-24 md:py-40 border-t border-stone-200">
        <SectionHeading note={`${smallWorksSizeRange()}くらい`}>小さな作品</SectionHeading>

        {/* Editorially staggered grid */}
        <div className="grid grid-cols-1 md:grid-cols-9 gap-y-16 md:gap-x-12 lg:gap-x-24">
          {SMALL_WORKS.map((work, idx) => (
            <motion.article 
              key={work.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.8, delay: (idx % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col group ${work.colSpan} ${work.offset || ''}`}
            >
              <button
                type="button"
                onClick={() => setExpandedImage({ photo: work.card.photo, alt: work.title })}
                className={`w-full overflow-hidden bg-stone-100 mb-3 ${work.aspect} relative text-left cursor-zoom-in`}
                aria-label={`${work.title} を拡大表示`}
              >
                <img
                  src={photoSrc(work.card.photo)}
                  srcSet={photoSrcSet(work.card.photo)}
                  sizes="(min-width: 768px) 45vw, calc(100vw - 48px)"
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              
              <div className="flex flex-col gap-4 group-hover:opacity-90 transition-opacity">
                <span className="font-['Inter',_sans-serif] text-[10px] md:text-xs text-stone-500 block border-b border-stone-200 pb-2">
                  No. {work.id}
                </span>

                <div className="flex flex-col mb-3 md:mb-4">
                  <h3 className="font-['Noto_Serif_JP',_serif] text-lg md:text-xl font-light text-stone-900 leading-tight whitespace-nowrap">
                    {work.title}
                  </h3>
                  <h4 className="font-['Inter',_sans-serif] text-[10px] md:text-xs text-stone-500 font-light mt-1 md:mt-1.5 pl-1">
                    {work.titleEn}
                  </h4>
                </div>

                <div className="w-full">
                  <div className="space-y-1 md:space-y-2 font-['Inter',_sans-serif] text-[10px] md:text-xs">
                    <div className="flex justify-between border-b border-stone-100 pb-1 md:pb-1.5">
                      <span className="font-['Noto_Serif_JP',_serif] text-stone-500 text-[11px] leading-4">
                        制作年
                      </span>
                      <span className="text-stone-700">
                        {work.year}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-stone-100 pb-1 md:pb-1.5">
                      <span className="font-['Noto_Serif_JP',_serif] text-stone-500 text-[11px] leading-4">
                        サイズ
                      </span>
                      <span className="text-stone-700 text-right">
                        {formatScale(work)}
                      </span>
                    </div>
                  </div>

                  <p className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-600 mt-4 md:mt-5 leading-relaxed font-light text-justify">
                    {work.summary}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </section>

      {expandedImage && (
        <div
          className="fixed inset-0 z-[120] bg-stone-950/60 backdrop-blur-[2px] px-6 py-10 md:px-12 md:py-16"
          onClick={() => setExpandedImage(null)}
        >
          <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
            <figure className="flex max-w-[90vw] flex-col items-center gap-4">
            <img
              src={photoSrc(expandedImage.photo)}
              srcSet={photoSrcSet(expandedImage.photo)}
              sizes="100vw"
              alt={expandedImage.alt}
              className="h-auto max-h-[72vh] max-w-[90vw] object-contain shadow-2xl md:max-h-[78vh] md:max-w-[80vw]"
              decoding="async"
            />
            <figcaption className="w-full font-['Noto_Serif_JP',_serif] text-left text-sm text-stone-200">
              {expandedImage.alt}
            </figcaption>
            </figure>
          </div>
        </div>
      )}
    </>
  );
};
