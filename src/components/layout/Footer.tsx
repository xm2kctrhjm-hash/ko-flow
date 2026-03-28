import React from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../../context/LocaleContext';

export function Footer() {
  const { t } = useLocale();

  const LINKS = {
    [t('footer.product')]: [
      { labelKey: 'footer.platform',    to: '/platform' },
      { labelKey: 'footer.howItWorks',  to: '/how-it-works' },
      { labelKey: 'footer.pricing',     to: '/pricing' },
    ],
    [t('footer.company')]: [
      { labelKey: 'footer.about',    to: '/about' },
      { labelKey: 'footer.blog',     to: '#' },
      { labelKey: 'footer.careers',  to: '#' },
    ],
    [t('footer.legal')]: [
      { labelKey: 'footer.privacy', to: '#' },
      { labelKey: 'footer.terms',   to: '#' },
      { labelKey: 'footer.gdpr',    to: '#' },
    ],
  };

  return (
    <footer style={{ background: '#07070a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="font-syne font-bold text-lg text-white mb-3 block">
              KO Flow
            </Link>
            <p className="font-dm text-sm leading-relaxed" style={{ color: '#374151' }}>
              {t('footer.tagline')}
            </p>
            <div className="flex gap-4 mt-6">
              {['𝕏', 'in', 'gh'].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="font-mono-code text-sm transition-colors duration-200 hover:text-[#6366f1]"
                  style={{ color: '#374151' }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="font-dm text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#1f2937' }}>
                {heading}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.labelKey}>
                    <Link
                      to={item.to}
                      className="font-dm text-sm transition-colors duration-200 hover:text-[#6b7280]"
                      style={{ color: '#374151' }}
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-16 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p className="font-dm text-xs" style={{ color: '#1f2937' }}>
            © {new Date().getFullYear()} KO Flow. {t('footer.rights')}
          </p>
          <p className="font-dm text-xs" style={{ color: '#111827' }}>
            {t('footer.builtFor')}
          </p>
        </div>
      </div>
    </footer>
  );
}
