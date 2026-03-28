import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

const FAQ_KEYS = [0, 1, 2, 3, 4];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLocale();

  return (
    <section style={{ background: '#09090b' }} className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-syne font-extrabold text-white text-center mb-12" style={{ fontSize: 'clamp(28px, 3vw, 48px)' }}>
          {t('faq.heading')}
        </h2>
        <div className="space-y-0">
          {FAQ_KEYS.map((i) => (
            <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <button
                className="w-full flex items-center justify-between py-5 text-left gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-dm text-base font-medium" style={{ color: '#e2e8f0' }}>{t(`faq.${i}.q`)}</span>
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-transform duration-200"
                  style={{ color: '#6366f1', transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="font-dm text-sm leading-[1.7] pb-5" style={{ color: '#64748b' }}>
                      {t(`faq.${i}.a`)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
