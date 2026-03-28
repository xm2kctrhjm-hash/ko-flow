import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { useLocale } from '../../context/LocaleContext';

const METRICS = [
  { display: '99.99%', labelKey: 'metric.uptime',    color: '#22c55e' },
  { display: '40%',    labelKey: 'metric.overhead',  color: '#6366f1' },
  { display: '3x',     labelKey: 'metric.response',  color: '#38bdf8' },
  { display: '40%',    labelKey: 'metric.pipeline',  color: '#8b5cf6' },
];

function MetricCard({ metric, index }: { metric: typeof METRICS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { t } = useLocale();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-xl p-8 text-center"
      style={{ border: '1px solid rgba(0,0,0,0.07)', borderTop: `2px solid ${metric.color}` }}
    >
      <div className="font-syne font-extrabold leading-none mb-3" style={{ fontSize: 'clamp(40px, 4vw, 60px)', color: '#09090b' }}>
        {metric.display}
      </div>
      <p className="font-dm text-sm font-medium" style={{ color: '#52525b' }}>
        {t(metric.labelKey)}
      </p>
    </motion.div>
  );
}

export function Metrics() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} className="py-24 dot-grid" style={{ background: '#f5f5f0' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <EyebrowLabel className="block mb-4" style={{ color: '#6366f1' }}>{t('metrics.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)', color: '#09090b' }}
          >
            {t('metrics.heading')}
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, i) => <MetricCard key={metric.labelKey} metric={metric} index={i} />)}
        </div>
      </div>
    </section>
  );
}
