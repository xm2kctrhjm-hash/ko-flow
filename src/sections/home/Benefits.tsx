import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

const ICONS = ['⚡', '🧠', '📈'];
const COLORS = ['#6366f1', '#8b5cf6', '#38bdf8'];

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const benefits = [0, 1, 2].map((i) => ({
    icon: ICONS[i],
    color: COLORS[i],
    title: t(`benefits.${i}.title`),
    description: t(`benefits.${i}.desc`),
  }));

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-syne font-extrabold leading-[1.1]"
            style={{ fontSize: 'clamp(36px, 4vw, 64px)' }}
          >
            <span className="text-white">{t('benefits.heading1')}</span>
            <br />
            <GradientText>{t('benefits.heading2')}</GradientText>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl p-8 cursor-default transition-all duration-300"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = `${b.color}66`;
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = `0 0 30px ${b.color}20`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--border-default)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
                style={{ background: `${b.color}20`, border: `1px solid ${b.color}30` }}
              >
                {b.icon}
              </div>
              <h3 className="font-syne font-bold text-xl text-white mb-3">{b.title}</h3>
              <p className="font-dm text-sm leading-[1.7]" style={{ color: '#64748b' }}>{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
