'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Send, QrCode, MapPin } from 'lucide-react';
import logo from '@root/logo.png';

const quickLinks = [
  { key: 'hero', labelKey: 'nav.home' },
  { key: 'about', labelKey: 'nav.about' },
  { key: 'services', labelKey: 'nav.services' },
  { key: 'contact', labelKey: 'nav.contact' },
];

const serviceLinks = ['service1', 'service2', 'service3', 'service4'];

export default function Footer() {
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-secondary dark:bg-gray-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo.src}
                alt="ZKTH"
                className="h-24 w-auto brightness-0 invert"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="text-primary font-semibold text-lg mb-5">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => scrollTo(link.key)}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {t(link.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-primary font-semibold text-lg mb-5">
              {t('footer.services')}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-gray-300 hover:text-white text-sm transition-colors text-left"
                  >
                    {t(`services.${s}.title`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-primary font-semibold text-lg mb-5">
              {t('footer.contact_info')}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://t.me/+85589528518"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <Send size={16} style={{ color: '#59ffff' }} />
                  Telegram: +855 89 528 518
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <QrCode size={16} style={{ color: '#59ffff' }} />
                WeChat: kterrence2006
              </li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61579118823177"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#59ffff' }}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/kXYGsCmCpjNCgzYc9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <MapPin size={16} style={{ color: '#59ffff' }} />
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
