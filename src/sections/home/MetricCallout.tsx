import React from 'react';
import { useCountUp } from '../../hooks/useScrollAnimation';
import { useLocale } from '../../context/LocaleContext';

export function MetricCallout() {
  const numRef = useCountUp(4821, 1800);
  const { t } = useLocale();

  return (
    <section style={{ background: '#f5f5f0' }} className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div
          className="font-syne font-extrabold leading-none mb-4"
          style={{ fontSize: 'clamp(72px, 10vw, 120px)', color: '#09090b' }}
        >
          <span ref={numRef as React.RefObject<HTMLSpanElement>}>4,821</span>
        </div>
        <p className="font-dm text-lg" style={{ color: '#52525b' }}>
          {t('metric.label')}
        </p>
      </div>
    </section>
  );
}
