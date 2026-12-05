import React from 'react';
import { Link } from 'react-router';
import profileImage from '../../assets/optimized/profile.jpg';
import profileImage2x from '../../assets/optimized/profile@2x.jpg';
import { SectionHeading } from './SectionHeading';

/** トップのプロフィールの節。ほかの節と同じく、見出しと罫線から始めて左に揃える */
export const AboutSection = () => {
  return (
    <section className="px-6 md:px-12 w-full max-w-[1400px] mx-auto py-24 md:py-32 border-t border-stone-200">
      <SectionHeading>プロフィール</SectionHeading>

      <Link to="/about" className="group inline-flex items-center gap-4 md:gap-6 mb-5 md:mb-6">
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden bg-stone-100 shrink-0">
          <img
            src={profileImage}
            srcSet={`${profileImage} 1x, ${profileImage2x} 2x`}
            sizes="(min-width: 768px) 96px, 64px"
            alt="mol のプロフィール写真"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <h3 className="font-['Inter',_sans-serif] text-lg md:text-xl font-medium tracking-[0.08em] text-stone-900 group-hover:text-stone-600 transition-colors">
          mol
        </h3>
      </Link>

      <p className="font-['Noto_Serif_JP',_serif] text-sm md:text-base text-stone-600 leading-relaxed font-light mb-8">
        大型のものから手のひらサイズまで、<br className="md:hidden" />LEGO<sup>&reg;</sup>ブロックで作品を制作しています。
      </p>

      <div className="flex flex-row flex-wrap gap-x-6 gap-y-3 md:gap-x-10 font-['Inter','Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-500">
        <Link to="/about" className="hover:text-stone-900 transition-colors">プロフィール</Link>
        <a href="https://x.com/mol_lego" target="_blank" rel="noopener noreferrer" aria-label="X（旧 Twitter）" className="hover:text-stone-900 transition-colors">X</a>
        <a href="https://www.instagram.com/mol_lego" target="_blank" rel="noopener noreferrer" className="hover:text-stone-900 transition-colors">Instagram</a>
        <a href="mailto:contact@mamorutanabe.com" className="hover:text-stone-900 transition-colors">お問い合わせ</a>
      </div>
    </section>
  );
};
