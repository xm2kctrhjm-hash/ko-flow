import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

const CARD_ICONS = ['📞', '💬', '📅'];
const CARD_COLORS = ['#6366f1', '#38bdf8', '#8b5cf6'];

export function DemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const cards = [0, 1, 2].map((i) => ({
    icon: CARD_ICONS[i],
    color: CARD_COLORS[i],
    title: t(`demo.card${i}.title`),
    description: t(`demo.card${i}.desc`),
    cta: t(`demo.card${i}.cta`),
    primary: i === 2,
  }));

  return (
    <section ref={ref} style={{ background: '#0d0d14' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold leading-[1.1]"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)' }}
          >
            <span className="text-white">{t('demo.heading1')}</span>
            <GradientText>{t('demo.heading2')}</GradientText>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl p-8 flex flex-col"
              style={{ background: 'var(--bg-card)', border: `1px solid ${card.primary ? 'rgba(99,102,241,0.3)' : 'var(--border-default)'}` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5" style={{ background: `${card.color}20`, border: `1px solid ${card.color}30` }}>
                {card.icon}
              </div>
              <h3 className="font-syne font-bold text-white text-xl mb-3">{card.title}</h3>
              <p className="font-dm text-sm leading-[1.7] flex-1 mb-6" style={{ color: '#64748b' }}>{card.description}</p>
              <button
                className="w-full py-3 rounded-xl text-sm font-dm font-medium transition-all duration-200"
                style={card.primary
                  ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#ffffff', boxShadow: '0 0 20px rgba(99,102,241,0.3)' }
                  : { background: 'transparent', color: card.color, border: `1px solid ${card.color}40` }
                }
                onMouseEnter={(e) => { if (card.primary) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(99,102,241,0.5)'; }}
                onMouseLeave={(e) => { if (card.primary) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(99,102,241,0.3)'; }}
              >
                {card.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
