import React, { useState } from 'react';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

export function ROICalculator() {
  const [teamSize, setTeamSize] = useState(10);
  const [avgSalary, setAvgSalary] = useState(50000);
  const { t, formatPrice } = useLocale();

  // Savings are in EUR, then formatPrice converts to current currency
  const savingsEur = Math.round(teamSize * avgSalary * 0.35);

  const inputStyle: React.CSSProperties = {
    background: '#09090b',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#ffffff',
    borderRadius: 12,
    padding: '12px 16px',
    width: '100%',
    fontFamily: 'DM Sans, sans-serif',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <section style={{ background: '#09090b' }} className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="rounded-2xl p-10" style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 className="font-syne font-extrabold text-white text-center mb-2" style={{ fontSize: 'clamp(24px, 2.5vw, 40px)' }}>
            {t('roi.heading')}
          </h2>
          <p className="font-dm text-sm text-center mb-10" style={{ color: '#64748b' }}>
            {t('roi.sub')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <label className="font-dm text-sm font-medium block mb-2" style={{ color: '#94a3b8' }}>
                {t('roi.teamSize')}
              </label>
              <input
                type="number"
                value={teamSize}
                onChange={(e) => setTeamSize(Math.max(1, parseInt(e.target.value) || 1))}
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                min={1}
              />
              <input type="range" min={1} max={200} value={teamSize} onChange={(e) => setTeamSize(parseInt(e.target.value))} className="w-full mt-3 accent-indigo-500" />
            </div>
            <div>
              <label className="font-dm text-sm font-medium block mb-2" style={{ color: '#94a3b8' }}>
                {t('roi.avgSalary')}
              </label>
              <input
                type="number"
                value={avgSalary}
                onChange={(e) => setAvgSalary(Math.max(1000, parseInt(e.target.value) || 1000))}
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                min={1000}
                step={1000}
              />
              <input type="range" min={20000} max={200000} step={5000} value={avgSalary} onChange={(e) => setAvgSalary(parseInt(e.target.value))} className="w-full mt-3 accent-indigo-500" />
            </div>
          </div>

          <div className="rounded-xl p-8 text-center" style={{ background: '#09090b', border: '1px solid rgba(99,102,241,0.2)' }}>
            <p className="font-dm text-sm mb-3" style={{ color: '#64748b' }}>{t('roi.savings')}</p>
            <GradientText className="font-syne font-extrabold block" style={{ fontSize: 'clamp(40px, 5vw, 64px)' } as React.CSSProperties}>
              {formatPrice(savingsEur)}
            </GradientText>
            <p className="font-dm text-xs mt-3" style={{ color: '#475569' }}>{t('roi.disclaimer')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
