import React from 'react';
import { motion } from 'framer-motion';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

export function Mission() {
  const { t } = useLocale();
  return (
    <section
      className="relative pt-32 pb-24 overflow-hidden"
      style={{ background: `radial-gradient(ellipse 800px 500px at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%), #09090b` }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-syne font-extrabold leading-[1.05] tracking-[-0.02em] mb-6"
          style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}
        >
          <span className="text-white">{t('mission.line1')}</span>
          <br />
          <span className="text-white">{t('mission.line2')}</span>
          <GradientText>{t('mission.gradient')}</GradientText>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-dm text-2xl font-medium mb-8"
          style={{ color: '#64748b' }}
        >
          {t('mission.sub')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="space-y-4 max-w-2xl"
        >
          <p className="font-dm text-base leading-[1.8]" style={{ color: '#64748b' }}>{t('mission.body1')}</p>
          <p className="font-dm text-base leading-[1.8]" style={{ color: '#64748b' }}>{t('mission.body2')}</p>
        </motion.div>
      </div>
    </section>
  );
}
