import React from 'react';
import { motion } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

export function PlatformHero() {
  const { t } = useLocale();
  return (
    <section
      className="relative pt-32 pb-20 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 800px 500px at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%),
          #09090b
        `,
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-4">
          <EyebrowLabel>{t('platform.eyebrow')}</EyebrowLabel>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-syne font-extrabold leading-[1.1] tracking-[-0.02em] mb-6"
          style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}
        >
          <span className="text-white">{t('platform.h1line1')}</span>
          <br />
          <GradientText>{t('platform.h1line2')}</GradientText>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-dm text-lg leading-[1.7] max-w-xl mx-auto"
          style={{ color: '#64748b' }}
        >
          {t('platform.sub')}
        </motion.p>
      </div>
    </section>
  );
}
