import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { useLocale } from '../../context/LocaleContext';

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();

  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    background: '#09090b',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#ffffff',
    borderRadius: 12,
    padding: '12px 16px',
    width: '100%',
    fontFamily: 'DM Sans, sans-serif',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <section ref={ref} style={{ background: '#09090b' }} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <h2 className="font-syne font-extrabold text-white leading-[1.1] mb-4" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              {t('contact.heading')}
            </h2>
            <p className="font-dm text-base leading-[1.7] mb-6" style={{ color: '#64748b' }}>
              {t('contact.sub')}
            </p>
            <a href="mailto:hello@koflow.ai" className="font-dm text-lg font-medium block mb-8 transition-opacity hover:opacity-70" style={{ color: '#818cf8' }}>
              hello@koflow.ai
            </a>
            <div className="flex gap-4">
              {[{ label: '𝕏 Twitter', href: '#' }, { label: 'LinkedIn', href: '#' }].map((link) => (
                <a key={link.label} href={link.href} className="font-dm text-sm transition-colors hover:text-white" style={{ color: '#475569' }}>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="rounded-2xl p-8" style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.07)' }}>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="font-syne font-bold text-white text-xl mb-2">{t('contact.sent')}</h3>
                  <p className="font-dm text-sm" style={{ color: '#64748b' }}>{t('contact.sentSub')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-dm text-xs font-medium block mb-1.5" style={{ color: '#64748b' }}>{t('contact.name')}</label>
                      <input
                        style={inputStyle}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                        onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                        placeholder={t('contact.namePlaceholder')}
                        required
                      />
                    </div>
                    <div>
                      <label className="font-dm text-xs font-medium block mb-1.5" style={{ color: '#64748b' }}>{t('contact.emailLabel')}</label>
                      <input
                        type="email"
                        style={inputStyle}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                        onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                        placeholder={t('contact.emailPlaceholder')}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-dm text-xs font-medium block mb-1.5" style={{ color: '#64748b' }}>{t('contact.company')}</label>
                    <input
                      style={inputStyle}
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                      placeholder={t('contact.companyPlaceholder')}
                    />
                  </div>
                  <div>
                    <label className="font-dm text-xs font-medium block mb-1.5" style={{ color: '#64748b' }}>{t('contact.message')}</label>
                    <textarea
                      style={{ ...inputStyle, minHeight: 120, resize: 'vertical' }}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                      placeholder={t('contact.messagePlaceholder')}
                      required
                    />
                  </div>
                  <Button type="submit" size="md" className="w-full justify-center">{t('contact.send')}</Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
