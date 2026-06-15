'use client';

import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { Building2, Shield, Users, Award } from 'lucide-react';
import banner from '@root/banner.jpg';

const features = [
  { icon: Building2, key: 'about_feat1' },
  { icon: Shield, key: 'about_feat2' },
  { icon: Users, key: 'about_feat3' },
  { icon: Award, key: 'about_feat4' },
];

const featLabels = {
  en: ['Accounting', 'Tax Compliance', 'CDC Registration', 'Business Consulting'],
  zh: ['会计服务', '税务合规', 'CDC注册', '商业咨询'],
  km: ['គណនេយ្យ', 'អនុលោមពន្ធ', 'ចុះបញ្ជី CDC', 'ប្រឹក្សាអាជីវកម្ម'],
};

export default function About() {
  const { t, locale } = useTranslation();
  const labels = featLabels[locale as keyof typeof featLabels] || featLabels.en;

  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4 sm:mb-6">
              {t('about.title')}
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 sm:mb-10">
              {t('about.description')}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                    className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50"
                  >
                    <div className="flex-shrink-0 w-8 sm:w-10 h-8 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon size={16} className="text-secondary dark:text-primary" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-200">
                      {labels[i]}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={banner.src}
                alt="ZKTH Office"
                className="w-full h-[250px] sm:h-[400px] lg:h-[500px] object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #024059, #037393)';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-transparent" />
            </div>

            <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 w-24 sm:w-32 h-24 sm:h-32 rounded-2xl bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary dark:text-primary">10+</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">Years</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
