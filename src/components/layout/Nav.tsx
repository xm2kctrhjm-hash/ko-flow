import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { useLocale } from '../../context/LocaleContext';
import type { Region } from '../../i18n/regions';
import { REGIONS, REGION_GROUPS } from '../../i18n/regions';
import type { Lang } from '../../i18n/translations';

const LANG_FLAGS: Record<Lang, string> = { en: '🇺🇸', de: '🇩🇪' };

export function Nav() {
  const location = useLocation();
  const { t, lang, setLang, region, setRegion } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [regionSearch, setRegionSearch] = useState('');

  const langRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);

  const NAV_LINKS = [
    { labelKey: 'nav.platform',    to: '/platform' },
    { labelKey: 'nav.howItWorks',  to: '/how-it-works' },
    { labelKey: 'nav.pricing',     to: '/pricing' },
    { labelKey: 'nav.about',       to: '/about' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (regionRef.current && !regionRef.current.contains(e.target as Node)) {
        setRegionOpen(false);
        setRegionSearch('');
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filteredRegions = regionSearch.trim()
    ? REGIONS.filter(r =>
        r.name.toLowerCase().includes(regionSearch.toLowerCase()) ||
        r.code.toLowerCase().includes(regionSearch.toLowerCase()) ||
        r.currency.toLowerCase().includes(regionSearch.toLowerCase())
      )
    : null;

  function handleSelectRegion(r: Region) {
    setRegion(r);
    setRegionOpen(false);
    setRegionSearch('');
  }

  const langs: { code: Lang; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: scrolled ? 'rgba(9,9,11,0.92)' : 'rgba(9,9,11,0.75)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-syne font-bold text-lg text-white tracking-tight hover:opacity-80 transition-opacity">
          KO Flow
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative font-dm text-sm transition-colors duration-200"
                style={{ color: isActive ? '#a5b4fc' : '#64748b' }}
                onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff'; }}
                onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#64748b'; }}
              >
                {t(link.labelKey)}
                {isActive && (
                  <span
                    className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full"
                    style={{ background: 'linear-gradient(90deg, #818cf8, #a78bfa)' }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-2">

          {/* ── Language toggle ── */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => { setLangOpen(!langOpen); setRegionOpen(false); }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-dm text-xs transition-all duration-200"
              style={{
                color: '#94a3b8',
                background: langOpen ? 'rgba(99,102,241,0.12)' : 'transparent',
                border: '1px solid',
                borderColor: langOpen ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(99,102,241,0.3)'; }}
              onMouseLeave={(e) => { if (!langOpen) (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <span className="text-sm leading-none">{LANG_FLAGS[lang]}</span>
              <span className="uppercase tracking-wide font-medium">{lang}</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="opacity-50" style={{ transform: langOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50"
                  style={{
                    background: '#0f1117',
                    border: '1px solid rgba(99,102,241,0.25)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                    minWidth: 140,
                  }}
                >
                  {langs.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 font-dm text-sm transition-colors duration-150 text-left"
                      style={{
                        color: lang === l.code ? '#a5b4fc' : '#94a3b8',
                        background: lang === l.code ? 'rgba(99,102,241,0.1)' : 'transparent',
                      }}
                      onMouseEnter={(e) => { if (lang !== l.code) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'; }}
                      onMouseLeave={(e) => { if (lang !== l.code) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                    >
                      <span className="text-base">{LANG_FLAGS[l.code]}</span>
                      <span>{l.label}</span>
                      {lang === l.code && <span className="ml-auto text-[#6366f1] text-xs">✓</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Region picker ── */}
          <div ref={regionRef} className="relative">
            <button
              onClick={() => { setRegionOpen(!regionOpen); setLangOpen(false); }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-dm text-xs transition-all duration-200"
              style={{
                color: '#94a3b8',
                background: regionOpen ? 'rgba(99,102,241,0.12)' : 'transparent',
                border: '1px solid',
                borderColor: regionOpen ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(99,102,241,0.3)'; }}
              onMouseLeave={(e) => { if (!regionOpen) (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <span className="text-sm leading-none">{region.flag}</span>
              <span className="font-medium tracking-wide">{region.code}</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="opacity-50" style={{ transform: regionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <AnimatePresence>
              {regionOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50"
                  style={{
                    background: '#0d0d16',
                    border: '1px solid rgba(99,102,241,0.25)',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.5)',
                    width: 300,
                  }}
                >
                  {/* Search */}
                  <div className="p-3 border-b border-white/[0.06]">
                    <div className="relative">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40">
                        <circle cx="6" cy="6" r="5" stroke="#94a3b8" strokeWidth="1.5"/>
                        <path d="M10 10l3 3" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <input
                        autoFocus
                        value={regionSearch}
                        onChange={(e) => setRegionSearch(e.target.value)}
                        placeholder="Search region..."
                        className="w-full pl-8 pr-3 py-2 rounded-lg font-dm text-sm bg-transparent outline-none"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: '#e2e8f0',
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)')}
                        onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
                      />
                    </div>
                    <p className="font-dm text-[10px] mt-2 px-1" style={{ color: '#475569' }}>
                      Region sets language &amp; currency automatically
                    </p>
                  </div>

                  {/* List */}
                  <div className="overflow-y-auto" style={{ maxHeight: 320 }}>
                    {filteredRegions ? (
                      filteredRegions.length === 0 ? (
                        <p className="font-dm text-sm text-center py-6" style={{ color: '#475569' }}>No results</p>
                      ) : (
                        <div className="py-2">
                          {filteredRegions.map((r) => (
                            <RegionRow key={r.code} r={r} selected={region.code === r.code} onSelect={handleSelectRegion} />
                          ))}
                        </div>
                      )
                    ) : (
                      REGION_GROUPS.map((grp) => {
                        const items = REGIONS.filter((r) => r.group === grp);
                        return (
                          <div key={grp}>
                            <div className="px-4 pt-3 pb-1">
                              <span className="font-mono-code text-[10px] tracking-widest uppercase" style={{ color: '#334155' }}>
                                {grp}
                              </span>
                            </div>
                            {items.map((r) => (
                              <RegionRow key={r.code} r={r} selected={region.code === r.code} onSelect={handleSelectRegion} />
                            ))}
                          </div>
                        );
                      })
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-px h-4 mx-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
          <Button size="sm" magnetic>{t('nav.bookDemo')}</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-5 bg-white transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(9,9,11,0.98)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-dm text-sm py-2"
                  style={{ color: location.pathname === link.to ? '#a5b4fc' : '#94a3b8' }}
                >
                  {t(link.labelKey)}
                </Link>
              ))}

              {/* Mobile lang + region */}
              <div className="flex gap-2 pt-2 border-t border-white/[0.06]">
                {langs.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-dm text-xs"
                    style={{
                      background: lang === l.code ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
                      border: '1px solid',
                      borderColor: lang === l.code ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.07)',
                      color: lang === l.code ? '#a5b4fc' : '#64748b',
                    }}
                  >
                    <span>{LANG_FLAGS[l.code]}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>

              <Button size="sm" className="mt-2 w-full">{t('nav.bookDemo')}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function RegionRow({
  r, selected, onSelect,
}: {
  r: Region;
  selected: boolean;
  onSelect: (r: Region) => void;
}) {
  return (
    <button
      onClick={() => onSelect(r)}
      className="w-full flex items-center gap-3 px-4 py-2 font-dm text-sm transition-colors duration-100 text-left"
      style={{
        color: selected ? '#a5b4fc' : '#94a3b8',
        background: selected ? 'rgba(99,102,241,0.1)' : 'transparent',
      }}
      onMouseEnter={(e) => { if (!selected) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'; }}
      onMouseLeave={(e) => { if (!selected) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
    >
      <span className="text-base w-6 text-center flex-shrink-0">{r.flag}</span>
      <span className="flex-1">{r.name}</span>
      <span className="font-mono-code text-[11px]" style={{ color: selected ? '#818cf8' : '#334155' }}>
        {r.currency}
      </span>
      {selected && <span className="text-[#6366f1] text-xs ml-1">✓</span>}
    </button>
  );
}
