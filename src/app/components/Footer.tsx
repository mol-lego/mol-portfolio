import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';

export const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/', {
      state: location.pathname === '/' ? { refreshHomeAt: Date.now() } : null,
    });
  };

  return (
    <footer className="w-full bg-stone-50 py-20 md:py-24 px-6 md:px-12 mt-12 border-t border-stone-200 flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        // 幅の上限はほかの節（1400px から左右の余白 48px を引いた幅）と同じにして、左端をそろえる
        className="w-full max-w-[1304px] mx-auto flex flex-col md:flex-row justify-between items-stretch md:items-end gap-10 md:gap-16"
      >
        <div className="flex flex-col items-start text-left gap-5">
          <button
            type="button"
            onClick={handleGoHome}
            className="font-['Inter',_sans-serif] text-4xl md:text-6xl font-medium tracking-[0.05em] text-stone-900"
          >
            mol
          </button>
          <div className="flex flex-col items-start text-left gap-3 md:gap-4">
            <Link to="/about" className="group flex items-center gap-4 text-stone-500 hover:text-stone-900 transition-colors">
              <span className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm">
                プロフィール
              </span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300 ease-out" strokeWidth={1.5} />
            </Link>
            <Link to="/process" className="group flex items-center gap-4 text-stone-500 hover:text-stone-900 transition-colors">
              <span className="font-['Noto_Serif_JP',_serif] text-xs md:text-sm">
                制作プロセス
              </span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300 ease-out" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
        
        {/* © と商標の注記は、スマホでもデスクトップでも右下に小さく置く */}
        <div className="flex flex-col items-end text-right gap-1">
          <p className="font-['Inter',_sans-serif] text-[10px] text-stone-500">
            © {new Date().getFullYear()} mol
          </p>
          <p className="font-['Noto_Serif_JP',_serif] text-[0.5625rem] leading-snug text-stone-400">
            LEGO<sup>&reg;</sup> はレゴ・グループの商標です。本サイトはレゴ・グループの公式サイトではありません。
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
