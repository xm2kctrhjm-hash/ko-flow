import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

const SATELLITES = [
  { label: 'HubSpot',    x: '15%', y: '20%', delay: 0 },
  { label: 'Brand Docs', x: '75%', y: '15%', delay: 0.3 },
  { label: 'Playbooks',  x: '85%', y: '55%', delay: 0.6 },
  { label: 'Slack',      x: '65%', y: '80%', delay: 0.9 },
  { label: 'Zendesk',    x: '20%', y: '75%', delay: 1.2 },
  { label: 'Edge Cases', x: '5%',  y: '50%', delay: 1.5 },
];

export function LearnStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} className="py-20" style={{ background: '#0d0d14' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="rounded-2xl overflow-hidden max-w-5xl mx-auto"
          style={{ border: '1px solid var(--border-default)' }}
        >
          <div className="flex flex-col md:flex-row">
            {/* Left: Animated network */}
            <div
              className="flex-1 relative min-h-[360px] flex items-center justify-center overflow-hidden"
              style={{ background: '#09090b' }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="absolute w-20 h-20 rounded-full border border-[#6366f1]/30" style={{ animation: 'pulse-ring 2.5s ease-out infinite' }} />
                <div className="absolute w-16 h-16 rounded-full border border-[#6366f1]/20" style={{ animation: 'pulse-ring 2.5s ease-out infinite 0.8s' }} />
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.5)' }}>
                  🧠
                </div>
                <span className="font-syne font-bold text-white text-sm mt-2">KO Flow</span>
              </motion.div>

              {SATELLITES.map((sat) => (
                <motion.div
                  key={sat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: sat.delay + 0.3 }}
                  className="absolute"
                  style={{ left: sat.x, top: sat.y, animation: `float-node ${4 + parseFloat(sat.x) * 0.01}s ease-in-out infinite`, animationDelay: `${sat.delay}s` }}
                >
                  <div className="px-3 py-1.5 rounded-lg" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)' }}>
                    <span className="font-dm text-xs text-white/60">{sat.label}</span>
                  </div>
                </motion.div>
              ))}

              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
                {SATELLITES.map((sat, i) => (
                  <motion.line
                    key={i}
                    x1="50%" y1="50%" x2={sat.x} y2={sat.y}
                    stroke="rgba(99,102,241,0.6)" strokeWidth="1" strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: sat.delay + 0.2 }}
                  />
                ))}
              </svg>
            </div>

            {/* Right: Copy */}
            <div className="flex-1 p-10 flex flex-col justify-center" style={{ background: '#f5f5f0' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                🧠
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-syne font-extrabold leading-[1.1] mb-4"
                style={{ fontSize: 'clamp(28px, 3vw, 48px)', color: '#09090b' }}
              >
                {t('learnStack.heading1')}
                <br />
                <span style={{ color: '#6366f1' }}>{t('learnStack.heading2')}</span>
              </motion.h2>
              <p className="font-dm text-base leading-[1.7]" style={{ color: '#52525b' }}>
                {t('learnStack.body')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
