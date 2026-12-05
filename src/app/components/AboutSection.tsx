import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import profileImage from '../../assets/optimized/profile.jpg';
import profileImage2x from '../../assets/optimized/profile@2x.jpg';

export const AboutSection = () => {
  return (
    <section className="px-6 md:px-12 w-full max-w-[1400px] mx-auto py-24 md:py-32 border-t border-stone-200 flex flex-col items-center text-center">
      <Link to="/about" className="group flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-5 bg-stone-100 mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
        >
          <img
            src={profileImage}
            srcSet={`${profileImage} 1x, ${profileImage2x} 2x`}
            sizes="(min-width: 768px) 128px, 96px"
            alt="Artist Portrait"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        <h2 className="font-['Inter',_sans-serif] text-sm md:text-base font-medium tracking-[0.08em] text-stone-900 mb-4 group-hover:text-stone-600 transition-colors">
          mol
        </h2>
      </Link>
      
      <p className="font-['Noto_Serif_JP',_serif] text-sm md:text-base text-stone-600 leading-relaxed font-light max-w-2xl mx-auto mb-10">
        大型のものから手のひらサイズまで、<br className="md:hidden" />LEGO<sup>&reg;</sup>ブロックで作品を制作しています。
      </p>

      <div className="flex flex-row flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-12 items-center border-t border-stone-200 pt-8 font-['Inter','Noto_Serif_JP',_serif] text-xs md:text-sm text-stone-500">
        <Link to="/about" className="hover:text-stone-900 transition-colors">プロフィール</Link>
        <a href="https://x.com/mol_lego" target="_blank" rel="noopener noreferrer" aria-label="X（旧 Twitter）" className="hover:text-stone-900 transition-colors">X</a>
        <a href="https://www.instagram.com/mol_lego" target="_blank" rel="noopener noreferrer" className="hover:text-stone-900 transition-colors">Instagram</a>
        <a href="mailto:contact@mamorutanabe.com" className="hover:text-stone-900 transition-colors">お問い合わせ</a>
      </div>
    </section>
  );
};
