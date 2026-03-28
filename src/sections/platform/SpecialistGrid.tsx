import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

const SPECIALISTS = [
  { key: 'emma',   name: 'Emma',   color: '#6366f1', emoji: '🤖' },
  { key: 'lucas',  name: 'Lucas',  color: '#8b5cf6', emoji: '🎯' },
  { key: 'maya',   name: 'Maya',   color: '#38bdf8', emoji: '💬' },
  { key: 'daniel', name: 'Daniel', color: '#10b981', emoji: '📊' },
  { key: 'sophia', name: 'Sophia', color: '#f59e0b', emoji: '🌐' },
  { key: 'custom', name: 'Custom', color: '#ec4899', emoji: '⚙️' },
];

export function SpecialistGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <EyebrowLabel className="block mb-4">{t('platform.specialists.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold leading-[1.1]"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)' }}
          >
            <span className="text-white">{t('platform.specialists.heading1')}</span>
            <br />
            <GradientText>{t('platform.specialists.heading2')}</GradientText>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALISTS.map((s, i) => {
            const caps = [
              t(`specialist.${s.key}.cap0`),
              t(`specialist.${s.key}.cap1`),
              t(`specialist.${s.key}.cap2`),
            ];
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 flex flex-col transition-all duration-300 cursor-default"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${s.color}66`;
                  el.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'var(--border-default)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `${s.color}20`, border: `1px solid ${s.color}40` }}
                  >
                    {s.emoji}
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-white text-xl leading-tight">{s.name}</h3>
                    <span className="font-dm text-[11px] tracking-widest uppercase font-medium" style={{ color: s.color }}>
                      {t(`role.${s.key}`)}
                    </span>
                  </div>
                </div>

                <p className="font-dm text-sm leading-[1.7] mb-5 flex-1" style={{ color: '#94a3b8' }}>
                  {t(`specialist.${s.key}.desc`)}
                </p>

                <ul className="space-y-2 mb-6">
                  {caps.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <span className="text-[#22c55e] text-sm">✓</span>
                      <span className="font-dm text-sm" style={{ color: '#64748b' }}>{cap}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full py-3 rounded-xl text-sm font-dm font-medium text-white transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${s.color}, ${s.color}cc)`,
                    boxShadow: `0 0 20px ${s.color}30`,
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 30px ${s.color}50`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 20px ${s.color}30`; }}
                >
                  {t('platform.deploy')} {s.name} →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
