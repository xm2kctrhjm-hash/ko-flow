import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocale } from '../../context/LocaleContext';

const TEAM = [
  { initials: 'KM', name: 'Kai Müller',   title: 'CEO & Co-Founder',    bio: 'Previously VP Engineering at a €2B SaaS. Built AI products for a decade.',               gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
  { initials: 'LP', name: 'Laura Park',   title: 'CTO & Co-Founder',    bio: 'Former ML Research Lead at a top-5 AI lab. PhD in NLP from Cambridge.',                   gradient: 'linear-gradient(135deg, #38bdf8, #6366f1)' },
  { initials: 'JR', name: 'James Rivera', title: 'Head of Product',      bio: 'Shipped 3 enterprise SaaS products from 0 to $50M ARR. Obsessed with workflows.',        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)' },
  { initials: 'AO', name: 'Amara Osei',   title: 'Head of GTM',          bio: '10 years in enterprise sales. Closed deals with Fortune 500s across 3 continents.',      gradient: 'linear-gradient(135deg, #10b981, #38bdf8)' },
];

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-syne font-extrabold text-white text-center mb-14"
          style={{ fontSize: 'clamp(28px, 3vw, 48px)' }}
        >
          {t('team.heading')}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center font-syne font-bold text-xl text-white mb-4" style={{ background: member.gradient }}>
                {member.initials}
              </div>
              <h3 className="font-syne font-bold text-white text-lg mb-1">{member.name}</h3>
              <p className="font-dm text-sm mb-3" style={{ color: '#64748b' }}>{member.title}</p>
              <p className="font-dm text-sm leading-[1.6]" style={{ color: '#475569' }}>{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
