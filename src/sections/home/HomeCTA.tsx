import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { GradientText } from '../../components/ui/GradientText';
import { useLocale } from '../../context/LocaleContext';

export function HomeCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} className="relative overflow-hidden py-36" style={{ background: '#110d1f' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 800px 500px at 50% 50%, rgba(99,102,241,0.18) 0%, transparent 70%)' }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-syne font-extrabold leading-[1.1] mb-6"
          style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}
        >
          <span className="text-white">{t('cta.heading1')}</span>
          <br />
          <GradientText>{t('cta.heading2')}</GradientText>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-dm text-lg mb-10"
          style={{ color: '#64748b' }}
        >
          {t('cta.sub')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Button size="lg" style={{ boxShadow: '0 0 40px rgba(99,102,241,0.4)' }}>
            {t('cta.bookDemo')}
          </Button>
          <Link to="/platform">
            <Button size="lg" variant="ghost">{t('cta.viewPlatform')}</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
