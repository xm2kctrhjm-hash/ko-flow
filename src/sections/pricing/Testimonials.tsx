import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const testimonials = [0, 1, 2].map((i) => ({
    badge: t(`testimonial.${i}.badge`),
    quote: t(`testimonial.${i}.quote`),
    name: t(`testimonial.${i}.name`),
    title: t(`testimonial.${i}.title`),
  }));

  return (
    <section ref={ref} className="py-24 dot-grid" style={{ background: '#f5f5f0' }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-syne font-extrabold text-center mb-14"
          style={{ fontSize: 'clamp(28px, 3vw, 48px)', color: '#09090b' }}
        >
          {t('testimonials.heading')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-7 flex flex-col"
              style={{ border: '1px solid rgba(0,0,0,0.07)' }}
            >
              <span className="self-start font-dm text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full mb-5" style={{ background: '#09090b', color: '#ffffff' }}>
                {item.badge}
              </span>
              <p className="font-dm text-base italic leading-[1.7] flex-1 mb-6" style={{ color: '#111827' }}>
                "{item.quote}"
              </p>
              <div>
                <p className="font-dm font-semibold text-sm" style={{ color: '#111827' }}>{item.name}</p>
                <p className="font-dm text-xs" style={{ color: '#6b7280' }}>{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
