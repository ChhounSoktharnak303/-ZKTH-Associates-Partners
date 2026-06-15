'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import banner from '@root/banner.jpg';

const floatTransition = {
  duration: 6,
  repeat: Infinity,
  ease: 'easeInOut' as const,
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

export default function Hero() {
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-secondary">
        <img
          src={banner.src}
          alt="ZKTH Banner"
          className="w-full h-full object-contain mx-auto"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = 'none';
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/70 via-secondary/60 to-secondary/75 dark:from-black/70 dark:via-secondary/60 dark:to-black/75" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 0 }}
            className="hidden sm:block absolute top-1/4 left-[10%] w-16 h-16 border-2 border-primary/20 rounded-full"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 0.8 }}
            className="hidden sm:block absolute top-1/3 right-[15%] w-12 h-12 bg-primary/10 rounded-lg rotate-45"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 1.6 }}
            className="hidden sm:block absolute bottom-1/4 left-[20%] w-20 h-20 border-2 border-primary/15 rounded-full"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 2.4 }}
            className="hidden sm:block absolute top-1/2 right-[25%] w-8 h-8 bg-primary/10 rounded-full"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 3.2 }}
            className="hidden sm:block absolute bottom-1/3 right-[10%] w-14 h-14 border border-primary/20 rounded-lg"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ ...floatTransition, delay: 4.0 }}
            className="hidden sm:block absolute top-[15%] left-[40%] w-6 h-6 bg-primary/15 rounded-full"
          />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div {...fadeUp(0.2)}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 mb-8">
            <Shield size={16} className="text-primary" />
            <span className="text-primary text-sm font-medium">
              Accounting & Tax
            </span>
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp(0.4)}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          {t('hero.headline')}
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          className="max-w-2xl mx-auto text-base sm:text-xl text-gray-200 leading-relaxed mb-8 sm:mb-10"
        >
          {t('hero.subheadline')}
        </motion.p>

        <motion.div
          {...fadeUp(0.8)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('contact')}
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-primary text-secondary font-semibold text-base sm:text-lg transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            {t('hero.cta_contact')}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-base sm:text-lg transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 backdrop-blur-sm"
          >
            {t('hero.cta_services')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
