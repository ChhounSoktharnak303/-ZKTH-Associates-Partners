'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { Users, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';

const statIcons = [Users, ShieldCheck, Sparkles, HeartHandshake];
const statKeys = ['team', 'compliance', 'service', 'trusted'] as const;

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <span ref={ref} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary dark:text-primary">
      {isInView ? value : 0}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  const { t } = useTranslation();

  const statConfig = [
    { value: 50, suffix: '+' },
    { value: 100, suffix: '%' },
    { value: 1000, suffix: '+' },
    { value: 500, suffix: '+' },
  ];

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-secondary/95 dark:from-gray-900 dark:to-secondary/90" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="            text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('whyus.title')}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {statKeys.map((key, idx) => {
            const Icon = statIcons[idx];
            const config = statConfig[idx];

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center p-6 lg:p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <Icon size={28} className="text-primary" />
                </div>
                <Counter value={config.value} suffix={config.suffix} />
                <div className="mt-2 text-primary font-semibold text-lg">
                  {t(`whyus.stats.${key}`)}
                </div>
                <div className="mt-1 text-white/60 text-sm">
                  {t(`whyus.labels.${key}`)}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
