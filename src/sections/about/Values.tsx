import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { useLocale } from '../../context/LocaleContext';

const VALUE_ICONS = ['🔒', '⚡', '🎯'];
const VALUE_COLORS = ['#6366f1', '#f59e0b', '#22c55e'];

export function Values() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const values = [0, 1, 2].map((i) => ({
    icon: VALUE_ICONS[i],
    color: VALUE_COLORS[i],
    title: t(`values.${i}.title`),
    description: t(`values.${i}.desc`),
  }));

  return (
    <section ref={ref} style={{ background: '#0d0d14' }} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <EyebrowLabel className="block mb-4">{t('values.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold text-white"
            style={{ fontSize: 'clamp(28px, 3vw, 48px)' }}
          >
            {t('values.heading')}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl p-8 transition-all duration-200"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = `${v.color}50`;
                el.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--border-default)';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5" style={{ background: `${v.color}20`, border: `1px solid ${v.color}30` }}>
                {v.icon}
              </div>
              <h3 className="font-syne font-bold text-white text-xl mb-3">{v.title}</h3>
              <p className="font-dm text-sm leading-[1.7]" style={{ color: '#64748b' }}>{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
