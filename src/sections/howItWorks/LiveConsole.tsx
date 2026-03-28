import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { GradientText } from '../../components/ui/GradientText';
import { LiveDot } from '../../components/ui/LiveDot';
import { useLiveFeed } from '../../hooks/useLiveFeed';
import { useLocale } from '../../context/LocaleContext';

export function LiveConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const feedItems = useLiveFeed(8, 2000);
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#0d0d14' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <EyebrowLabel className="block mb-4">{t('console.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold leading-[1.1]"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)' }}
          >
            <span className="text-white">{t('console.heading1')}</span>
            <br />
            <GradientText>{t('console.heading2')}</GradientText>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto rounded-2xl overflow-hidden"
          style={{ background: '#0a0a10', border: '1px solid rgba(99,102,241,0.2)', boxShadow: '0 0 60px rgba(99,102,241,0.08)' }}
        >
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="font-mono-code text-xs ml-3" style={{ color: '#475569' }}>{t('console.label')}</span>
            </div>
            <div className="flex items-center gap-2">
              <LiveDot size={7} />
              <span className="font-mono-code text-xs" style={{ color: '#22c55e' }}>{t('console.active')}</span>
            </div>
          </div>

          <div className="p-5 space-y-4 min-h-[440px]">
            {feedItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-4"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}>
                  {item.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-dm text-sm font-semibold" style={{ color: item.color }}>{item.specialist}</span>
                    <span className="font-mono-code text-[11px]" style={{ color: '#334155' }}>{item.timestamp}</span>
                  </div>
                  <p className="font-dm text-sm leading-relaxed" style={{ color: '#64748b' }}>{item.action}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
