import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

const PLANS = [
  { key: 'emma',  name: 'Emma',  emoji: '🤖', color: '#6366f1', eurPrice: 349, popular: false },
  { key: 'lucas', name: 'Lucas', emoji: '🎯', color: '#8b5cf6', eurPrice: 549, popular: true  },
  { key: 'maya',  name: 'Maya',  emoji: '💬', color: '#38bdf8', eurPrice: 449, popular: false },
];

const FEATURE_COUNT = 5;

export function PricingCards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t, formatPrice } = useLocale();

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan, i) => {
            const features = Array.from({ length: FEATURE_COUNT }, (_, fi) => t(`plan.${plan.key}.f${fi}`));
            return (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-8 flex flex-col relative"
                style={
                  plan.popular
                    ? {
                        background: 'linear-gradient(135deg, #0f0d1f, #13102a)',
                        border: '1px solid rgba(99,102,241,0.5)',
                        boxShadow: '0 0 60px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
                        transform: 'translateY(-12px)',
                      }
                    : { background: '#0f1117', border: '1px solid rgba(255,255,255,0.07)' }
                }
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="font-dm text-xs font-semibold text-white px-4 py-1.5 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                      {t('pricing.popular')}
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl" style={{ background: `${plan.color}20`, border: `1px solid ${plan.color}40` }}>
                    {plan.emoji}
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-white text-lg">{plan.name}</h3>
                    <span className="font-dm text-xs" style={{ color: '#64748b' }}>{t(`plan.${plan.key}.role`)}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span
                      className="font-syne font-extrabold"
                      style={{
                        fontSize: 48,
                        ...(plan.popular
                          ? { background: 'linear-gradient(90deg, #818cf8, #a78bfa, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }
                          : { color: '#ffffff' }),
                      }}
                    >
                      {formatPrice(plan.eurPrice)}
                    </span>
                    <span className="font-dm text-base" style={{ color: '#475569' }}>{t('pricing.period')}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span style={{ color: plan.color }} className="text-sm">✓</span>
                      <span className="font-dm text-sm" style={{ color: '#94a3b8' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className="w-full py-3.5 rounded-xl font-dm text-sm font-medium text-white transition-all duration-200"
                  style={
                    plan.popular
                      ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 24px rgba(99,102,241,0.4)' }
                      : { background: 'transparent', border: `1px solid ${plan.color}40`, color: plan.color }
                  }
                  onMouseEnter={(e) => { if (plan.popular) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(99,102,241,0.6)'; }}
                  onMouseLeave={(e) => { if (plan.popular) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 24px rgba(99,102,241,0.4)'; }}
                >
                  {t('pricing.deploy')} {plan.name} →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
