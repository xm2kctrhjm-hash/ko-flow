import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EyebrowLabel } from '../../components/ui/EyebrowLabel';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

const STEP_COLORS = ['#f59e0b', '#8b5cf6', '#6366f1', '#10b981'];
const STEP_EMOJIS = ['🌐', '🎯', '🤖', '📊'];

export function WorkflowSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const steps = [0, 1, 2, 3].map((i) => ({
    number: `0${i + 1}`,
    name: t(`step.${i}.name`),
    subtitle: t(`step.${i}.sub`),
    color: STEP_COLORS[i],
    emoji: STEP_EMOJIS[i],
  }));

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <EyebrowLabel className="block mb-4">{t('hiw.workflow.eyebrow')}</EyebrowLabel>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-syne font-extrabold leading-[1.1]"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)' }}
          >
            <span className="text-white">{t('hiw.workflow.heading1')}</span>
            <GradientText>{t('hiw.workflow.heading2')}</GradientText>
          </motion.h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-[52px] left-[12.5%] right-[12.5%] h-px" style={{ background: 'rgba(99,102,241,0.15)' }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }}
              className="h-full origin-left"
              style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #38bdf8)' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="font-mono-code text-xs font-medium mb-4 px-2.5 py-1 rounded-full"
                  style={{ background: `${step.color}15`, border: `1px solid ${step.color}40`, color: step.color }}
                >
                  {step.number}
                </div>
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-all duration-300"
                  style={{ background: `${step.color}15`, border: `1px solid ${step.color}40`, boxShadow: inView ? `0 0 20px ${step.color}20` : 'none' }}
                >
                  {step.emoji}
                </div>
                <h3 className="font-syne font-bold text-white text-lg mb-2">{step.name}</h3>
                <p className="font-dm text-sm" style={{ color: '#64748b' }}>{step.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
