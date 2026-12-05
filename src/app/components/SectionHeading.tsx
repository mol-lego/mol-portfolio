import React from 'react';

/** 節の見出しの文字。罫線を引かない節（記録）でも同じ文字にする。
 *  節の区切りが分かるよう、中の作品名（大型作品で 20〜28px）より大きくする */
export const sectionHeadingText =
  "font-['Noto_Serif_JP',_serif] text-2xl md:text-4xl font-medium text-stone-900";

type SectionHeadingProps = {
  /** 節の中の小見出しは h3 */
  as?: 'h2' | 'h3';
  /** 見出しの右に小さく添える語（寸法の範囲など） */
  note?: React.ReactNode;
  children: React.ReactNode;
};

/** トップの節の見出し。和文の見出しと、右端まで伸びる罫線 */
export const SectionHeading = ({ as: Tag = 'h2', note, children }: SectionHeadingProps) => (
  <div className="flex items-center gap-6 mb-6 md:mb-8">
    <div className="flex items-baseline gap-3 md:gap-4">
      <Tag className={sectionHeadingText}>{children}</Tag>
      {note && (
        <p className="font-['Noto_Serif_JP',_serif] text-[10px] md:text-xs text-stone-500">
          {note}
        </p>
      )}
    </div>
    <div className="h-[1px] bg-stone-300 flex-1" />
  </div>
);
