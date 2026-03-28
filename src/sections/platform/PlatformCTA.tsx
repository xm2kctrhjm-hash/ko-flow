import React from 'react';
import { Button } from '../../components/ui/Button';
import { useLocale } from '../../context/LocaleContext';

export function PlatformCTA() {
  const { t } = useLocale();
  return (
    <section className="py-24" style={{ background: '#0f0d1f', borderTop: '1px solid rgba(99,102,241,0.1)' }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-syne font-extrabold text-white mb-4" style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>
          {t('platformCTA.heading')}
        </h2>
        <p className="font-dm text-lg mb-8" style={{ color: '#64748b' }}>
          {t('platformCTA.sub')}
        </p>
        <Button size="lg" style={{ boxShadow: '0 0 40px rgba(99,102,241,0.35)' }}>
          {t('platformCTA.bookDemo')}
        </Button>
      </div>
    </section>
  );
}
