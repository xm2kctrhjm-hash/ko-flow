import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { useLocale } from '../../context/LocaleContext';

const SPECIALISTS = [
  { name: 'Emma',   roleKey: 'role.emma',   color: '#6366f1', emoji: '🤖' },
  { name: 'Lucas',  roleKey: 'role.lucas',  color: '#8b5cf6', emoji: '🎯' },
  { name: 'Maya',   roleKey: 'role.maya',   color: '#38bdf8', emoji: '💬' },
  { name: 'Daniel', roleKey: 'role.daniel', color: '#10b981', emoji: '📊' },
  { name: 'Sophia', roleKey: 'role.sophia', color: '#f59e0b', emoji: '🌐' },
  { name: 'Custom', roleKey: 'role.custom', color: '#ec4899', emoji: '⚙️' },
];

export function SpecialistPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#0d0d14' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <EyebrowLabel className="block mb-4">{t('preview.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-syne font-extrabold text-white"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)' }}
          >
            {t('preview.heading')}
          </motion.h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-6 md:overflow-visible">
          {SPECIALISTS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="snap-start flex-shrink-0 rounded-xl p-4 cursor-pointer transition-all duration-200 flex flex-col items-center text-center"
              style={{ width: 160, minWidth: 160, background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}
              onClick={() => navigate('/platform')}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = `${s.color}60`;
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = `0 0 20px ${s.color}20`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--border-default)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-3"
                style={{ background: `${s.color}20`, border: `1px solid ${s.color}30` }}
              >
                {s.emoji}
              </div>
              <p className="font-syne font-bold text-white text-sm mb-1">{s.name}</p>
              <p className="font-dm text-xs mb-3" style={{ color: '#64748b' }}>{t(s.roleKey)}</p>
              <span className="font-dm text-xs" style={{ color: s.color }}>→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
