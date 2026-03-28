import React from 'react';
import { useLocale } from '../../context/LocaleContext';

const LOGOS = ['AcmeCorp', 'BrightPath', 'NovaTech', 'ScaleUp.io', 'Meridian', 'Fortis'];

export function SocialProof() {
  const { t } = useLocale();
  return (
    <section style={{ background: '#0d0d14', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <p className="font-dm text-xs tracking-widest uppercase text-center mb-8" style={{ color: '#374151' }}>
          {t('socialProof.trusted')}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {LOGOS.map((logo) => (
            <span
              key={logo}
              className="font-dm text-base font-semibold tracking-tight transition-colors duration-200 hover:text-[#475569] cursor-default"
              style={{ color: '#1f2937' }}
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
