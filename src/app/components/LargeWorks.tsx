import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { formatScale, workPath, worksInGroup } from '../works.js';
import { photoSrc, photoSrcSet } from '../photos.js';
import { SectionHeading } from './SectionHeading';

// 新しい順。展示会で最近の作品を見て来た人に、その作品から順に見せる（同じ年は works.js の並び）
const LARGE_WORKS = [...worksInGroup('large')].sort((a, b) => b.year - a.year);

export const LargeWorks = () => {
  return (
    <section className="px-6 md:px-12 w-full max-w-[1400px] mx-auto pt-16 pb-16 md:py-32 border-t border-stone-200">
      <SectionHeading>大型作品</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        {LARGE_WORKS.map((work, idx) => (
          <motion.article 
            key={work.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            // 下に 80px 広げて判定する。スマホの冒頭の下に覗く最初の写真も、スクロールの前から出す
            viewport={{ once: true, margin: "0px 0px 80px 0px" }}
            transition={{ duration: 0.8, delay: (idx % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer"
          >
            <Link to={workPath(work)} className="block aspect-[4/3] w-full overflow-hidden bg-stone-100 mb-4 relative">
              <img
                src={photoSrc(work.card.photo)}
                srcSet={photoSrcSet(work.card.photo)}
                sizes="(min-width: 1400px) 616px, (min-width: 768px) calc(50vw - 96px), calc(100vw - 48px)"
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              {/* Paper overlay interaction */}
              <div className="absolute inset-0 bg-stone-900/0 transition-colors duration-500 group-hover:bg-stone-900/5" />
            </Link>

            <div className="flex flex-col gap-4">
              <span className="font-['Inter',_sans-serif] text-[10px] md:text-xs text-stone-500 block border-b border-stone-200 pb-2">
                No. {work.id}
              </span>

              <div className="flex flex-col mb-4 md:mb-5">
                <h3 className="font-['Noto_Serif_JP',_serif] text-[clamp(1.25rem,4.5vw,1.75rem)] font-light text-stone-900 leading-tight whitespace-nowrap">
                  {work.title}
                </h3>
                <h4 className="font-['Inter',_sans-serif] text-xs md:text-sm text-stone-500 font-light mt-1 md:mt-2 pl-1">
                  {work.titleEn}
                </h4>
              </div>

              <div className="w-full">
                <div className="space-y-2 md:space-y-4 font-['Inter',_sans-serif] text-xs md:text-sm">
                  <div className="flex justify-between border-b border-stone-100 pb-1.5 md:pb-2">
                    <span className="font-['Noto_Serif_JP',_serif] text-stone-500 text-[10px]">
                      制作年
                    </span>
                    <span className="text-stone-700">
                      {work.year}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-1.5 md:pb-2">
                    <span className="font-['Noto_Serif_JP',_serif] text-stone-500 text-[10px]">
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

                <Link
                  to={workPath(work)}
                  className="mt-5 md:mt-6 inline-block w-fit font-['Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-800 border-b border-stone-400 pb-1 hover:border-stone-900 transition-colors"
                >
                  作品の詳細を見る
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
