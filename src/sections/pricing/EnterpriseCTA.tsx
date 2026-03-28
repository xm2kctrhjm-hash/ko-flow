import React from 'react';
import { Button } from '../../components/ui/Button';
import { useLocale } from '../../context/LocaleContext';

export function EnterpriseCTA() {
  const { t } = useLocale();
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#0f0d1f' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 600px 400px at 50% 50%, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="font-syne font-extrabold text-white mb-4" style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>
          {t('enterprise.heading')}
        </h2>
        <p className="font-dm text-lg mb-8" style={{ color: '#64748b' }}>
          {t('enterprise.sub')}
        </p>
        <Button size="lg" style={{ boxShadow: '0 0 40px rgba(99,102,241,0.4)' }}>
          {t('enterprise.cta')}
        </Button>
      </div>
    </section>
  );
}
