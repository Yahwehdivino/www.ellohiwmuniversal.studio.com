import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';

export function PublicFooter() {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    highContrast,
    toggleHighContrast,
    setView,
    t,
  } = useApp();
  const { isAuthenticated } = useAuth();

  return (
    <footer className="border-t border-[#D99A24]/35 bg-[#041330]/92 text-[#F7F4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2.5">
            <BrandLogo variant="full" showCorporation />
            <p className="text-xs italic tracking-[0.08em] text-[#FFD86A] pt-1">
              {BRAND.corporateMotto[language]}
            </p>
            <p className="text-xs text-[#C9CCD0]">
              {BRAND.purposeTagline[language]}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-[11px] text-[#98A9C4]">
              <a
                href={BRAND.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFD86A] hover:underline"
              >
                {BRAND.officialDomain}
              </a>
              <span>Squarespace ID: {BRAND.squarespaceProfileId}</span>
            </div>
          </div>

          <nav
            aria-label={language === 'es' ? 'Navegación de pie de página' : 'Footer navigation'}
            className="md:col-span-4 space-y-2.5 text-sm"
          >
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9CCD0]">
              {language === 'es' ? 'Navegación' : 'Navigation'}
            </p>
            <div className="grid grid-cols-2 gap-2 text-[#C9CCD0]">
              <a href="#inicio" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.home')}
              </a>
              <a href="#nosotros" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.about')}
              </a>
              <a href="#divisiones" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.divisions')}
              </a>
              <a href="#consejo-fundacion" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.council')}
              </a>
              <a href="#tecnologia" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.technology')}
              </a>
              <a href="#servicios" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.services')}
              </a>
              <a href="#certificaciones" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.certifications')}
              </a>
              <a href="#informacion" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.platform')}
              </a>
              <a href="#contacto" className="hover:text-[#FFD86A] transition-corporate">
                {t('nav.contact')}
              </a>
              <button
                type="button"
                onClick={() => setView(isAuthenticated ? 'admin' : 'login')}
                className="text-left text-[#FFD86A] hover:underline cursor-pointer"
              >
                {t('footer.privatePortal')}
              </button>
            </div>
          </nav>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9CCD0]">
              {t('hero.controls.language')} / {t('hero.controls.theme')}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#06489A] border-[#D99A24] text-[#F7F4E8]'
                    : 'border-white/15 text-[#C9CCD0] hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#06489A] border-[#D99A24] text-[#F7F4E8]'
                    : 'border-white/15 text-[#C9CCD0] hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="px-3 py-1.5 rounded-md text-xs font-medium border border-white/15 text-[#C9CCD0] hover:text-white transition-corporate cursor-pointer"
              >
                {theme === 'dark' ? t('hero.controls.light') : t('hero.controls.dark')}
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                aria-label={t('hero.controls.highContrastAria')}
                onClick={toggleHighContrast}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate cursor-pointer ${
                  highContrast
                    ? 'bg-[#FFE37D] border-[#FFE37D] text-[#000000]'
                    : 'border-white/15 text-[#C9CCD0] hover:text-white'
                }`}
              >
                {t('hero.controls.highContrast')}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#C9CCD0]">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName} — {BRAND.corporation}. {t('footer.rights')}
          </p>
          <a href="#inicio" className="hover:text-[#FFD86A] transition-corporate">
            {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}
