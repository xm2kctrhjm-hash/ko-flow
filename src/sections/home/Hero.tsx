import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { LiveDot } from '../../components/ui/LiveDot';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useParticleCanvas } from '../../hooks/useParticleCanvas';
import { useLiveFeed } from '../../hooks/useLiveFeed';
import { useLocale } from '../../context/LocaleContext';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function Hero() {
  const { t } = useLocale();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleCanvas(canvasRef, 70, 150);

  const words = [t('hero.word0'), t('hero.word1'), t('hero.word2'), t('hero.word3')];
  const { displayed } = useTypewriter({ words });
  const feedItems = useLiveFeed(6, 2200);

  const headingWords1 = t('hero.line1').split(' ');
  const headingWords2 = t('hero.line2').split(' ');

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 1000px 700px at 25% 60%, #0f0d1f 0%, #09090b 65%),
          radial-gradient(ellipse 600px 400px at 85% 15%, rgba(99,102,241,0.08) 0%, transparent 70%)
        `,
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left */}
          <div className="flex-1 lg:w-[55%] min-w-0 overflow-hidden">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
              style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              <LiveDot />
              <span className="font-mono-code text-xs font-medium tracking-widest uppercase" style={{ color: '#a5b4fc' }}>
                {t('hero.badge')}
              </span>
            </motion.div>

            {/* Headline */}
            <h1
              className="font-syne font-extrabold leading-[1.05] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(36px, 4vw, 60px)' }}
            >
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-x-4">
                  {headingWords1.map((word, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.6, ease }}
                      className="text-white inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-x-4">
                  {headingWords2.map((word, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (i + headingWords1.length) * 0.08, duration: 0.6, ease }}
                      className="text-white inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6, ease }}
                >
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #818cf8, #a78bfa, #67e8f9)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {displayed}
                  </span>
                  <span className="animate-blink ml-1" style={{ color: '#6366f1', WebkitTextFillColor: '#6366f1' }}>|</span>
                </motion.div>
              </div>
            </h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease }}
              className="font-dm text-lg leading-[1.7] mb-8 max-w-[480px]"
              style={{ color: '#64748b' }}
            >
              {t('hero.sub')}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button size="lg">{t('hero.bookDemo')}</Button>
              <Button size="lg" variant="ghost">{t('hero.seePlatform')}</Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col gap-2"
            >
              {[t('hero.proof0'), t('hero.proof1'), t('hero.proof2')].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-[#22c55e] text-sm">✓</span>
                  <span className="font-dm text-sm" style={{ color: '#64748b' }}>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Live terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease }}
            className="w-full lg:w-[45%] max-w-[520px]"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(15,13,31,0.9)',
                border: '1px solid rgba(99,102,241,0.2)',
                boxShadow: '0 0 40px rgba(99,102,241,0.08)',
              }}
            >
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-2">
                  <LiveDot size={6} />
                  <span className="font-mono-code text-xs" style={{ color: '#64748b' }}>{t('hero.terminal.label')}</span>
                </div>
                <span className="font-mono-code text-xs" style={{ color: '#22c55e' }}>{t('hero.terminal.active')}</span>
              </div>

              <div className="p-4 space-y-3 min-h-[320px]">
                {feedItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs"
                      style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}
                    >
                      {item.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-0.5">
                        <span className="font-dm text-xs font-medium" style={{ color: item.color }}>
                          {item.specialist}
                        </span>
                        <span className="font-mono-code text-[10px]" style={{ color: '#475569' }}>
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="font-dm text-xs leading-relaxed truncate" style={{ color: '#64748b' }}>
                        {item.action}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
