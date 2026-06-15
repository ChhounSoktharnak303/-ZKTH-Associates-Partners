'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle, MapPin, X, QrCode } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import wechatQr from '@root/wechat-qr.png';

export default function Contact() {
  const { t } = useTranslation();
  const [wechatOpen, setWechatOpen] = useState(false);

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="            text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300">
            {t('contact.subtitle')}
          </p>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="group"
          >
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <Send size={24} className="text-secondary dark:text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-secondary dark:text-white mb-2">
                {t('contact.telegram')}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-4">
                {t('contact.telegram_desc')}
              </p>
              <a
                href="https://t.me/+85589528518"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#0088cc] text-white font-medium text-xs sm:text-sm transition-all duration-300 hover:bg-[#0077b5] hover:-translate-y-0.5 hover:shadow-lg"
              >
                <MessageCircle size={18} />
                +855 89 528 518
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group"
          >
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary dark:text-primary"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-secondary dark:text-white mb-2">
                {t('contact.facebook')}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-4">
                {t('contact.facebook_desc')}
              </p>
              <a
                href="https://www.facebook.com/profile.php?id=61579118823177"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#1877F2] text-white font-medium text-xs sm:text-sm transition-all duration-300 hover:bg-[#166fe5] hover:-translate-y-0.5 hover:shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                {t('contact.facebook_btn')}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group"
          >
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <QrCode size={24} className="text-secondary dark:text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-secondary dark:text-white mb-2">
                {t('contact.wechat')}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-2">
                {t('contact.wechat_desc')}
              </p>
              <p className="text-secondary dark:text-primary font-medium text-xs sm:text-sm mb-4">
                ID: {t('contact.wechat_id')}
              </p>
              <button
                onClick={() => setWechatOpen(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#07C160] text-white font-medium text-xs sm:text-sm transition-all duration-300 hover:bg-[#06ad56] hover:-translate-y-0.5 hover:shadow-lg"
              >
                <QrCode size={18} />
                {t('contact.wechat_hint')}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group"
          >
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin size={24} className="text-secondary dark:text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-secondary dark:text-white mb-2">
                {t('contact.location')}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-4">
                {t('contact.location_desc')}
              </p>
              <a
                href="https://maps.app.goo.gl/kXYGsCmCpjNCgzYc9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-secondary text-white font-medium text-xs sm:text-sm transition-all duration-300 hover:bg-secondary-light hover:-translate-y-0.5 hover:shadow-lg"
              >
                <MapPin size={18} />
                {t('contact.location_btn')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {wechatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setWechatOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 mx-4 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-gray-700"
            >
              <button
                onClick={() => setWechatOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="text-center">
                <h3 className="text-xl font-bold text-secondary dark:text-white mb-2">
                  {t('contact.wechat_popup_title')}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  {t('contact.wechat_popup_desc')}
                </p>

                <div className="w-44 sm:w-56 h-44 sm:h-56 mx-auto bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center overflow-hidden border-2 border-primary/20">
                  <img
                    src={wechatQr.src}
                    alt="WeChat QR Code"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        const div = document.createElement('div');
                        div.className = 'text-center p-4';
                        div.innerHTML = `<div class="text-4xl mb-2">📱</div><div class="text-sm text-secondary dark:text-primary font-medium">${t('contact.wechat_id')}</div>`;
                        parent.appendChild(div);
                      }
                    }}
                  />
                </div>

                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  ID: <span className="font-semibold text-secondary dark:text-primary">{t('contact.wechat_id')}</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
