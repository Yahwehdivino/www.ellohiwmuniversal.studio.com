import { useState } from 'react';
import { Contrast, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';

export function PublicHeader() {
  const { language, setLanguage, theme, toggleTheme, highContrast, toggleHighContrast, setView, t } =
    useApp();
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = [
    { href: '#nosotros', label: t('nav.about') },
    { href: '#divisiones', label: t('nav.divisions') },
    { href: '#consejo-fundacion', label: t('nav.council') },
    { href: '#tecnologia', label: t('nav.technology') },
    { href: '#informacion', label: t('nav.platform') },
  ];

  const handleOpenPrivate = () => {
    setMobileOpen(false);
    setView(isAuthenticated ? 'admin' : 'login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#F7F4E8]/94 dark:bg-[#061A40]/92">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand lockup */}
        <a
          href="#inicio"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#21A8F6] rounded-md"
        >
          <BrandLogo variant="compact" />
        </a>

        {/* Zone 2: 5 concise single-line informative navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2B3D5E] dark:text-[#C9CCD0]"
        >
          {primaryLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D99A24] hover:text-[#061A40] dark:hover:text-[#F7F4E8] transition-corporate"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick High Contrast Accessibility Switch + Primary Contact Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            aria-label={t('hero.controls.highContrastAria')}
            title={t('hero.controls.highContrast')}
            onClick={toggleHighContrast}
            className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
              highContrast
                ? 'bg-[#FFE37D] text-[#000000] border-[#000000] dark:border-[#FFE37D]'
                : 'border-[#061A40]/20 dark:border-[#D99A24]/40 bg-[#EFECE0] dark:bg-[#0A2352] text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24]'
            }`}
          >
            <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">{t('hero.controls.highContrast')}</span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-corporate ${
                highContrast
                  ? 'bg-[#000000] border-[#000000]'
                  : 'bg-[#061A40]/20 dark:bg-white/20 border-transparent'
              }`}
            >
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full transition-transform ${
                  highContrast
                    ? 'translate-x-3.5 bg-[#FFE37D]'
                    : 'translate-x-0.5 bg-[#061A40] dark:bg-[#F7F4E8]'
                }`}
              />
            </span>
          </button>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/50 transition-corporate whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('nav.contact')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t('nav.menu')}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/10 transition-corporate cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#061A40]/12 dark:border-[#D99A24]/20 bg-[#F7F4E8] dark:bg-[#041330] px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
            <a
              href="#inicio"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/5"
            >
              {t('nav.home')}
            </a>
            {primaryLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#servicios"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/5"
            >
              {t('nav.services')}
            </a>
            <a
              href="#certificaciones"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/5"
            >
              {t('nav.certifications')}
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:bg-[#061A40]/5 dark:hover:bg-white/5"
            >
              {t('nav.contact')}
            </a>
            <button
              type="button"
              onClick={handleOpenPrivate}
              className="text-left px-3 py-2.5 rounded-lg text-xs font-medium text-[#8A5510] dark:text-[#FFD86A] hover:bg-[#061A40]/5 dark:hover:bg-white/5 cursor-pointer"
            >
              {t('nav.privateArea')}
            </button>
          </nav>

          <div className="pt-3 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352]">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-corporate cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-corporate cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                EN
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                aria-label={t('hero.controls.highContrastAria')}
                onClick={toggleHighContrast}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                  highContrast
                    ? 'bg-[#FFE37D] text-[#000000] border-[#000000]'
                    : 'border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-[#061A40] dark:text-[#F7F4E8]'
                }`}
              >
                <Contrast className="w-4 h-4" aria-hidden="true" />
                <span>{t('hero.controls.highContrast')}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#FFD86A]" />
                    <span>{t('hero.controls.light')}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#06489A]" />
                    <span>{t('hero.controls.dark')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
