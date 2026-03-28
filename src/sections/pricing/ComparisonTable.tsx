import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

const FEATURE_KEYS = [
  'table.feat.multichannel', 'table.feat.outreach', 'table.feat.scheduling',
  'table.feat.tickets', 'table.feat.leads', 'table.feat.crm',
  'table.feat.brand', 'table.feat.csat', 'table.feat.pipeline',
  'table.feat.escalation', 'table.feat.kb', 'table.feat.multilang',
];

const VALUES = [
  [true,  false, true ], [false, true,  false], [false, true,  false],
  [true,  false, true ], [false, true,  false], [true,  true,  true ],
  [true,  true,  true ], [true,  false, true ], [false, true,  false],
  [true,  false, true ], [true,  false, true ], [true,  true,  true ],
];

const SPECIALISTS = [
  { name: 'Emma',  color: '#6366f1' },
  { name: 'Lucas', color: '#8b5cf6' },
  { name: 'Maya',  color: '#38bdf8' },
];

export function ComparisonTable() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Header */}
          <div className="grid grid-cols-4 px-6 py-4" style={{ background: '#0f1117', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="font-dm text-sm font-medium" style={{ color: '#475569' }}>{t('table.feature')}</div>
            {SPECIALISTS.map((s) => (
              <div key={s.name} className="text-center font-syne font-bold text-sm" style={{ color: s.color }}>{s.name}</div>
            ))}
          </div>

          {FEATURE_KEYS.map((key, i) => (
            <div
              key={key}
              className="grid grid-cols-4 px-6 py-3.5 items-center"
              style={{ background: i % 2 === 0 ? '#0f1117' : '#0d0d14', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
            >
              <span className="font-dm text-sm" style={{ color: '#94a3b8' }}>{t(key)}</span>
              {VALUES[i].map((val, j) => (
                <div key={j} className="flex justify-center">
                  {val
                    ? <span style={{ color: SPECIALISTS[j].color }} className="text-base">✓</span>
                    : <span style={{ color: '#1f2937' }} className="text-base">—</span>
                  }
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
