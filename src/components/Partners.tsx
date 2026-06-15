'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import logo1 from '@root/logo1.png';
import logo2 from '@root/logo2.png';
import logo3 from '@root/logo3.png';
import logo4 from '@root/logo4.png';
import logo5 from '@root/logo5.png';

const partnerLogos = [logo1.src, logo2.src, logo3.src, logo4.src, logo5.src];

export default function Partners() {
  const { t } = useTranslation();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let pos = 0;
    let animId: number;
    const speed = 0.4;

    const animate = () => {
      if (!isHovered) {
        pos -= speed;
        const totalWidth = el.scrollWidth;
        const oneSet = totalWidth / 3;
        if (pos <= -oneSet) pos = 0;
        el.style.transform = `translateX(${pos}px)`;
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="            text-center mb-8 sm:mb-14"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4">
            {t('partners.title')}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent pointer-events-none" />

        <div className="flex overflow-hidden">
          <div
            ref={scrollerRef}
            className="flex items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ transform: 'translateX(0px)', willChange: 'transform' }}
          >
            {[...partnerLogos, ...partnerLogos, ...partnerLogos].map((src, i) => (
              <div key={i} className="flex-shrink-0 mx-8">
                <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full partner-glow transition-all duration-500 hover:scale-110 border-2 border-primary/20 hover:border-primary/50 overflow-hidden bg-white dark:bg-gray-800">
                  <img
                    src={src}
                    alt={`Partner ${(i % 5) + 1}`}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        const fallback = document.createElement('div');
                        fallback.className = 'w-full h-full rounded-full flex items-center justify-center text-white font-bold text-xl';
                        const colors = ['#59ffff', '#024059', '#037393', '#00cccc', '#024059'];
                        const color = colors[(i % 5) % colors.length];
                        fallback.style.background = `linear-gradient(135deg, ${color}, ${color}88)`;
                        fallback.textContent = `P${(i % 5) + 1}`;
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
