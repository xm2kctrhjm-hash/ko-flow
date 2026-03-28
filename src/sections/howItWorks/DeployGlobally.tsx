import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { LiveDot } from '../../components/ui/LiveDot';
import { useLocale } from '../../context/LocaleContext';

const COL1 = [
  { flag: '🇩🇪', lang: 'Deutsch' }, { flag: '🇫🇷', lang: 'Français' },
  { flag: '🇯🇵', lang: '日本語' }, { flag: '🇪🇸', lang: 'Español' },
  { flag: '🇧🇷', lang: 'Português' }, { flag: '🇨🇳', lang: '中文' },
  { flag: '🇸🇦', lang: 'العربية' }, { flag: '🇳🇱', lang: 'Nederlands' },
  { flag: '🇮🇹', lang: 'Italiano' }, { flag: '🇰🇷', lang: '한국어' },
  { flag: '🇸🇪', lang: 'Svenska' }, { flag: '🇵🇱', lang: 'Polski' },
  { flag: '🇮🇳', lang: 'हिन्दी' }, { flag: '🇬🇷', lang: 'Ελληνικά' },
  { flag: '🇹🇷', lang: 'Türkçe' },
];

const COL2 = [
  { flag: '🇺🇸', lang: 'English' }, { flag: '🇷🇺', lang: 'Русский' },
  { flag: '🇨🇿', lang: 'Čeština' }, { flag: '🇷🇴', lang: 'Română' },
  { flag: '🇭🇺', lang: 'Magyar' }, { flag: '🇩🇰', lang: 'Dansk' },
  { flag: '🇫🇮', lang: 'Suomi' }, { flag: '🇳🇴', lang: 'Norsk' },
  { flag: '🇮🇱', lang: 'עברית' }, { flag: '🇹🇭', lang: 'ภาษาไทย' },
  { flag: '🇻🇳', lang: 'Tiếng Việt' }, { flag: '🇮🇩', lang: 'Bahasa' },
  { flag: '🇺🇦', lang: 'Українська' }, { flag: '🇿🇦', lang: 'Afrikaans' },
  { flag: '🇦🇷', lang: 'Castellano' },
];

const FEATURED_LANGS = ['EN', 'DE', 'FR', 'ES', 'JP', 'ZH'];

function LangCard({ flag, lang }: { flag: string; lang: string }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 cursor-default"
      style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.07)' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(99,102,241,0.4)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
    >
      <span className="text-lg">{flag}</span>
      <span className="font-dm text-sm text-white/60">{lang}</span>
    </div>
  );
}

function ScrollColumn({ items, speed }: { items: typeof COL1; speed: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex flex-col gap-3 fade-mask-y overflow-hidden" style={{ maxHeight: 420 }}>
      <div className="flex flex-col gap-3" style={{ animation: `scroll-up ${speed} linear infinite` }}>
        {doubled.map((item, i) => <LangCard key={`${item.lang}-${i}`} {...item} />)}
      </div>
    </div>
  );
}

export function DeployGlobally() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono-code text-xs tracking-widest uppercase mb-4 block" style={{ color: '#818cf8' }}>
              {t('global.eyebrow')}
            </span>
            <h2 className="font-syne font-extrabold text-white leading-[1.1] mb-6" style={{ fontSize: 'clamp(32px, 3.5vw, 52px)' }}>
              {t('global.heading1')}<br />
              <span style={{ color: '#6366f1' }}>{t('global.heading2')}</span>
            </h2>
            <p className="font-dm text-base leading-[1.7] mb-8" style={{ color: '#64748b' }}>
              {t('global.body')}
            </p>
            <div className="flex items-center gap-3 mb-6">
              <LiveDot />
              <span className="font-dm text-sm" style={{ color: '#94a3b8' }}>{t('global.indicator')}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURED_LANGS.map((lang) => (
                <span key={lang} className="font-mono-code text-xs px-3 py-1.5 rounded-lg" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8' }}>
                  {lang}
                </span>
              ))}
              <span className="font-dm text-xs px-3 py-1.5 rounded-lg" style={{ color: '#475569' }}>+24 more</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-3"
          >
            <ScrollColumn items={COL1} speed="14s" />
            <ScrollColumn items={COL2} speed="19s" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
