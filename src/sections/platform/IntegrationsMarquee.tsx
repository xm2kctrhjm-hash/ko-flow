import React from 'react';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { useLocale } from '../../context/LocaleContext';

const ROW1 = [
  { label: 'HubSpot',    abbr: 'HS', color: '#ff7a59' },
  { label: 'Salesforce', abbr: 'SF', color: '#00a1e0' },
  { label: 'Slack',      abbr: 'SL', color: '#4a154b' },
  { label: 'Calendly',   abbr: 'CA', color: '#006bff' },
  { label: 'Zapier',     abbr: 'ZA', color: '#ff4a00' },
  { label: 'Stripe',     abbr: 'ST', color: '#635bff' },
  { label: 'Zendesk',    abbr: 'ZD', color: '#03363d' },
  { label: 'Intercom',   abbr: 'IC', color: '#1f8ded' },
];

const ROW2 = [
  { label: 'Notion',        abbr: 'NO', color: '#000000' },
  { label: 'Jira',          abbr: 'JR', color: '#0052cc' },
  { label: 'Gmail',         abbr: 'GM', color: '#ea4335' },
  { label: 'Google Sheets', abbr: 'GS', color: '#34a853' },
  { label: 'Pipedrive',     abbr: 'PD', color: '#1a1a1a' },
  { label: 'Apollo',        abbr: 'AP', color: '#3b41f6' },
  { label: 'LinkedIn',      abbr: 'LI', color: '#0077b5' },
  { label: 'Typeform',      abbr: 'TF', color: '#262627' },
];

function LogoPill({ label, abbr, color }: { label: string; abbr: string; color: string }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl flex-shrink-0" style={{ background: '#13151f', border: '1px solid rgba(255,255,255,0.08)' }}>
      <span className="w-7 h-7 rounded-lg flex items-center justify-center font-syne font-bold text-xs flex-shrink-0" style={{ background: `${color}22`, color }}>
        {abbr}
      </span>
      <span className="font-dm text-sm text-white/60 whitespace-nowrap">{label}</span>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: typeof ROW1; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div
      className="flex gap-4 overflow-hidden"
      onMouseEnter={(e) => { const row = e.currentTarget.firstChild as HTMLDivElement; if (row) row.style.animationPlayState = 'paused'; }}
      onMouseLeave={(e) => { const row = e.currentTarget.firstChild as HTMLDivElement; if (row) row.style.animationPlayState = 'running'; }}
    >
      <div className="flex gap-4 flex-shrink-0" style={{ animation: `${reverse ? 'scroll-right' : 'scroll-left'} ${reverse ? '20s' : '25s'} linear infinite` }}>
        {doubled.map((item, i) => <LogoPill key={`${item.label}-${i}`} {...item} />)}
      </div>
    </div>
  );
}

export function IntegrationsMarquee() {
  const { t } = useLocale();
  return (
    <section style={{ background: '#0d0d14' }} className="py-20">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <EyebrowLabel className="block mb-4">{t('integrations.eyebrow')}</EyebrowLabel>
        <h2 className="font-syne font-extrabold text-white" style={{ fontSize: 'clamp(28px, 3vw, 48px)' }}>
          {t('integrations.heading')}
        </h2>
      </div>
      <div className="space-y-4 fade-mask-x overflow-hidden">
        <MarqueeRow items={ROW1} />
        <MarqueeRow items={ROW2} reverse />
      </div>
      <p className="text-center font-dm text-sm mt-10" style={{ color: '#374151' }}>
        {t('integrations.caption')}
      </p>
    </section>
  );
}
