import React from 'react';
import { motion } from 'framer-motion';
import { EyebrowLabel } from '../components/ui/EyebrowLabel';
import { GradientText } from '../components/ui/GradientText';
import { WorkflowSteps } from '../sections/howItWorks/WorkflowSteps';
import { LiveConsole } from '../sections/howItWorks/LiveConsole';
import { Metrics } from '../sections/howItWorks/Metrics';
import { DeployGlobally } from '../sections/howItWorks/DeployGlobally';
import { DemoSection } from '../sections/howItWorks/DemoSection';
import { useLocale } from '../context/LocaleContext';

function HowItWorksHero() {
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
          <EyebrowLabel>{t('hiw.eyebrow')}</EyebrowLabel>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-syne font-extrabold leading-[1.1] tracking-[-0.02em] mb-6"
          style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}
        >
          <span className="text-white">{t('hiw.h1part1')}</span>
          <GradientText>{t('hiw.h1gradient')}</GradientText>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-dm text-lg leading-[1.7] max-w-xl mx-auto"
          style={{ color: '#64748b' }}
        >
          {t('hiw.sub')}
        </motion.p>
      </div>
    </section>
  );
}

export default function HowItWorks() {
  return (
    <>
      <HowItWorksHero />
      <WorkflowSteps />
      <LiveConsole />
      <Metrics />
      <DeployGlobally />
      <DemoSection />
    </>
  );
}
