'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { Receipt, SearchCheck, Building2, FileCheck, CheckCircle2 } from 'lucide-react';

const serviceIcons = [Receipt, SearchCheck, Building2, FileCheck];
const serviceKeys = ['service1', 'service2', 'service3', 'service4'] as const;

const serviceItems: Record<string, string[][]> = {
  en: [
    ['Professional Team Support', 'One-Stop Service', 'Higher Approval Rate', 'Legal Compliance Protection'],
    ['Tax Compliance', 'Legal Tax Planning', 'Reduce Tax Risks'],
    ['Legal Advisory', 'GDT Tax Clearance Certificate', 'MOC Dissolution Certificate', 'ACAR Deregistration Certificate', 'Customs Deregistration Documents', 'CDC Deregistration Certificate', 'Other Government Certificates'],
    ['0% Import Duty', '0% Import VAT', 'Exemption from Prepayment Tax', 'Incentives on Minimum and Profit Tax', 'Dividend Distribution Tax Exemption', 'Government Approval Support'],
  ],
  zh: [
    ['专业团队代办', '一站式服务', '提高通过率', '合法合规保障'],
    ['税务合规性', '合法避税', '降低税务风险'],
    ['公司注销法律顾问', '税务局(GDT)税务清算证明', '商业部(MOC)企业注销证明', 'ACAR监管注销证明', '海关总署进出口核销与注册注销证明', '柬埔寨发展理事会(CDC)注册注销证明', '其他相关政府部门注销证明书'],
    ['免海关进口税（税率0%）', '免海关进口增值税10%（税率0%）', '免预交利润所得税1%', '最低税1%和利润所得税20%', '免盈利分配税', '执行政府部门登记批文'],
  ],
  km: [
    ['ក្រុមការងារជំនាញ', 'សេវាកម្មតែមួយកន្លែង', 'បង្កើនអត្រាជោគជ័យ', 'ធានាការអនុវត្តតាមច្បាប់'],
    ['ការអនុលោមតាមពន្ធ', 'ការរៀបចំពន្ធស្របច្បាប់', 'កាត់បន្ថយហានិភ័យពន្ធ'],
    ['ប្រឹក្សាច្បាប់', 'លិខិតបញ្ជាក់បិទបញ្ជីពន្ធ GDT', 'លិខិតបញ្ជាក់ពី MOC', 'លិខិតបញ្ជាក់ពី ACAR', 'លិខិតបញ្ជាក់ពីគយ', 'លិខិតបញ្ជាក់ពី CDC', 'លិខិតបញ្ជាក់ផ្សេងៗពីស្ថាប័នរដ្ឋ'],
    ['ពន្ធនាំចូល 0%', 'VAT នាំចូល 0%', 'លើកលែងពន្ធប្រាក់ចំណេញជាមុន', 'អត្ថប្រយោជន៍លើពន្ធអប្បបរមា និងពន្ធប្រាក់ចំណេញ', 'លើកទែងពន្ធចែកចាយប្រាក់ចំណេញ', 'គាំទ្រការអនុម័តពីរដ្ឋាភិបាល'],
  ],
};

const floatTransition = {
  duration: 6,
  repeat: Infinity,
  ease: 'easeInOut' as const,
};

function AnimatedIcon({ Icon, index }: { Icon: React.ComponentType<{ size?: number; className?: string }>; index: number }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ ...floatTransition, delay: index * 0.5 }}
      className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
    >
      <Icon size={28} className="text-secondary dark:text-primary" />
    </motion.div>
  );
}

function ServiceCard({ serviceKey, Icon, items, index }: { serviceKey: string; Icon: React.ComponentType<{ size?: number; className?: string }>; items: string[]; index: number }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -10, scale: 1.01 }}
      className="group relative perspective-[1000px]"
    >
      <div className="relative h-full p-5 sm:p-6 lg:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-500 hover:border-primary/40 hover:shadow-primary/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] via-transparent to-secondary/[0.08] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-primary/[0.06] blur-3xl group-hover:bg-primary/[0.12] transition-all duration-700 group-hover:scale-150" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-secondary/[0.04] blur-3xl group-hover:bg-secondary/[0.08] transition-all duration-700 group-hover:scale-150" />

        <div className="absolute top-0 right-0">
          <motion.span
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
            className="inline-block px-3 py-1 text-[10px] font-bold tracking-widest text-primary/40 dark:text-primary/30 group-hover:text-primary/70 transition-colors duration-500"
          >
            {String(index + 1).padStart(2, '0')}
          </motion.span>
        </div>

        <div className="relative z-10">
          <AnimatedIcon Icon={Icon} index={index} />

          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 + 0.15 }}
            className="text-lg sm:text-xl font-bold text-secondary dark:text-white mb-4 leading-tight"
          >
            {t(`services.${serviceKey}.title`)}
          </motion.h3>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.25 }}
            className="h-0.5 w-10 bg-gradient-to-r from-primary to-primary/30 rounded-full mb-4 origin-left"
          />

          <ul className="space-y-2.5">
            {items.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 + index * 0.15 }}
                className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 group/item"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                </motion.div>
                <span className="group-hover/item:text-secondary dark:group-hover/item:text-white transition-colors duration-300">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.15 + 0.5 }}
          className="absolute bottom-3 right-4 text-[10px] text-gray-300 dark:text-gray-600 font-mono"
        >
          {isInView && (
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1, delay: index * 0.15 + 0.6, ease: 'easeInOut' }}
              className="block h-px bg-gradient-to-l from-primary/30 to-transparent"
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { t, locale } = useTranslation();
  const items = serviceItems[locale] || serviceItems.en;

  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-32 bg-gray-50/50 dark:bg-gray-900/50 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ ...floatTransition, delay: 0 }}
          className="absolute top-20 left-[5%] w-20 h-20 border-2 border-primary/10 rounded-full hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ ...floatTransition, delay: 1.5 }}
          className="absolute top-40 right-[8%] w-12 h-12 bg-primary/[0.06] rounded-lg rotate-45 hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ ...floatTransition, delay: 3 }}
          className="absolute bottom-32 left-[12%] w-16 h-16 border-2 border-primary/10 rounded-full hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ ...floatTransition, delay: 4.5 }}
          className="absolute bottom-40 right-[15%] w-10 h-10 bg-primary/[0.06] rounded-full hidden lg:block"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4">
            {t('services.title')}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="w-20 h-1 bg-gradient-to-r from-primary via-primary-dark to-primary rounded-full mx-auto"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {serviceKeys.map((serviceKey, idx) => {
            const Icon = serviceIcons[idx];
            return (
              <ServiceCard
                key={serviceKey}
                serviceKey={serviceKey}
                Icon={Icon}
                items={items[idx]}
                index={idx}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
