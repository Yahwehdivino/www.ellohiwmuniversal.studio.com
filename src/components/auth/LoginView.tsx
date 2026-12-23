import { ArrowLeft, Eye, Globe, Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';

export function LoginView() {
  const { language, setLanguage, theme, toggleTheme, setView, t } = useApp();
  const { signInWithGoogle, enterDemoSession, signingIn, authError } = useAuth();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F7F4E8] dark:bg-[#061A40] text-[#061A40] dark:text-[#F7F4E8]">
      {/* Minimal top utility bar */}
      <header className="border-b border-[#061A40]/12 dark:border-[#D99A24]/20 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setView('public')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] transition-corporate cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('login.backPublic')}</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/12 dark:border-[#C9CCD0]/15">
            <Globe className="w-3.5 h-3.5 ml-1.5 mr-1 text-[#536480] dark:text-[#C9CCD0]" />
            <button
              type="button"
              onClick={() => setLanguage('es')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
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
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                language === 'en'
                  ? 'bg-[#06489A] text-[#F7F4E8]'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t('hero.controls.theme')}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 hover:border-[#D99A24] transition-corporate cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FFD86A]" />
            ) : (
              <Moon className="w-4 h-4 text-[#06489A]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Centered Split Auth Layout */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#D99A24]/40 bg-[#FCFBF6] dark:bg-[#0A2352]">
          {/* Left Institutional Column */}
          <div className="lg:col-span-5 p-8 bg-[#061A40] text-[#F7F4E8] flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-[#D99A24]/30">
            <div className="space-y-6">
              <BrandLogo variant="full" showCorporation />
              <div className="h-px w-full gold-hairline" aria-hidden="true" />
              <p className="font-display text-sm tracking-[0.16em] text-[#FFD86A]">
                {BRAND.slogan[language]}
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-medium text-[#FFD86A]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('login.securityTitle')}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#C9CCD0]">{t('login.securityBody')}</p>
            </div>
          </div>

          {/* Right Auth Action Column */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {t('login.title')}
              </h1>
              <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                {t('login.subtitle')}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/35 text-xs text-red-700 dark:text-red-300"
              >
                {authError}
              </div>
            )}

            <div className="space-y-4">
              <button
                type="button"
                disabled={signingIn}
                onClick={() => void signInWithGoogle()}
                className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 min-h-[48px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] disabled:opacity-60 text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                <span>{signingIn ? t('login.signingIn') : t('login.googleBtn')}</span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-[#061A40]/12 dark:border-[#C9CCD0]/15" />
                <span className="px-3 text-xs text-[#536480] dark:text-[#C9CCD0]">
                  {language === 'es' ? 'o' : 'or'}
                </span>
                <div className="flex-grow border-t border-[#061A40]/12 dark:border-[#C9CCD0]/15" />
              </div>

              <button
                type="button"
                onClick={enterDemoSession}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[44px] rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/25 hover:border-[#D99A24] text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                <span>{t('login.demoBtn')}</span>
              </button>

              <p className="text-xs leading-relaxed text-[#536480] dark:text-[#C9CCD0]">
                {t('login.demoNote')}
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-4 px-6 text-center text-xs text-[#536480] dark:text-[#C9CCD0]">
        {BRAND.fullName} — {BRAND.corporation}
      </footer>
    </div>
  );
}
