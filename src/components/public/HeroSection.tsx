import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Contrast,
  Globe,
  Moon,
  Presentation,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import { CORPORATE_DIVISIONS, DivisionTemplate } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { CorporateService } from '../../types';
import { BrandLogo } from '../ui/BrandLogo';
import { dispatchOpenPresentation } from './CorporatePresentationModal';
import { EmblemAnatomyModal } from './EmblemAnatomyModal';

function matchesDivisionService(division: DivisionTemplate, service: CorporateService): boolean {
  const svcDiv = service.division.trim().toLowerCase();
  const divEs = division.nameEs.trim().toLowerCase();
  const divEn = division.nameEn.trim().toLowerCase();

  if (svcDiv === divEs || svcDiv === divEn) return true;
  if (division.id === 'divine-maison' && (svcDiv.includes('divine') || svcDiv.includes('maison'))) {
    return true;
  }
  if (division.id === 'essencetech' && (svcDiv.includes('essencetech') || svcDiv.includes('tecnolog'))) {
    return true;
  }
  if (division.id === 'universal-wellness' && (svcDiv.includes('wellness') || svcDiv.includes('bienestar'))) {
    return true;
  }
  if (
    division.id === 'margarita-hope' &&
    (svcDiv.includes('margarita') || svcDiv.includes('hope') || svcDiv.includes('fundaci'))
  ) {
    return true;
  }
  if (division.id === 'celestiar-studios' && (svcDiv.includes('celestiar') || svcDiv.includes('studio'))) {
    return true;
  }
  if (division.id === 'aeterlum' && svcDiv.includes('aeterlum')) {
    return true;
  }
  return false;
}

function getShortDivisionLabel(division: DivisionTemplate): string {
  switch (division.id) {
    case 'divine-maison':
      return 'Divine Maison';
    case 'essencetech':
      return 'EssenceTech';
    case 'universal-wellness':
      return 'Universal Wellness';
    case 'margarita-hope':
      return 'Margarita Hope';
    case 'celestiar-studios':
      return 'Celestiar Studios';
    case 'aeterlum':
      return 'Aeterlum';
    default:
      return division.nameEs.replace('ELLOHIWM ', '');
  }
}

export function HeroSection() {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    highContrast,
    toggleHighContrast,
    publicServices,
    t,
  } = useApp();
  const [emblemModalOpen, setEmblemModalOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [failedStripImages, setFailedStripImages] = useState<Record<string, boolean>>({});
  const [selectedDivisionId, setSelectedDivisionId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeServices = useMemo(
    () => publicServices.filter((s) => s.active).sort((a, b) => a.order - b.order),
    [publicServices]
  );

  const divisionEntries = useMemo(() => {
    return CORPORATE_DIVISIONS.map((division) => {
      const services = activeServices.filter((service) =>
        matchesDivisionService(division, service)
      );
      return {
        division,
        services,
      };
    });
  }, [activeServices]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return divisionEntries.filter(({ division, services }) => {
      if (selectedDivisionId !== 'all' && division.id !== selectedDivisionId) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        division.nameEs,
        division.nameEn,
        division.subtitleEs,
        division.subtitleEn,
        division.mottoEs,
        division.mottoEn,
        division.summaryEs,
        division.summaryEn,
        ...division.scopeEs,
        ...division.scopeEn,
        ...(division.programs ?? []).flatMap((p) => [
          p.nameEs,
          p.nameEn,
          p.detailEs ?? '',
          p.detailEn ?? '',
        ]),
        ...services.flatMap((s) => [
          s.titleEs,
          s.titleEn,
          s.descriptionEs,
          s.descriptionEn,
          s.division,
        ]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [divisionEntries, selectedDivisionId, normalizedQuery]);

  const totalMatchingServices = useMemo(
    () => filteredEntries.reduce((sum, entry) => sum + entry.services.length, 0),
    [filteredEntries]
  );

  const hasActiveFilters = selectedDivisionId !== 'all' || normalizedQuery.length > 0;
  const focusedEntry =
    selectedDivisionId !== 'all' && filteredEntries.length === 1 ? filteredEntries[0] : null;

  const handleJumpToDivision = (divisionId: string) => {
    window.dispatchEvent(
      new CustomEvent('ellohiwm:select-division', { detail: { divisionId } })
    );
    const target = document.getElementById('divisiones');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToServices = (divisionName: string) => {
    window.dispatchEvent(
      new CustomEvent('ellohiwm:filter-services', { detail: { division: divisionName } })
    );
    const target = document.getElementById('servicios');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSelectedDivisionId('all');
    setSearchQuery('');
  };

  return (
    <section
      id="inicio"
      aria-labelledby="heading-inicio"
      className="relative min-h-[86vh] flex items-center border-b border-[#061A40]/12 dark:border-[#D99A24]/25 bg-gradient-to-b from-[#F7F4E8]/52 via-[#F7F4E8]/32 to-[#F7F4E8]/72 dark:from-[#04122d]/45 dark:via-[#04122d]/20 dark:to-[#04122d]/62"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Primary 2-column corporate website hero over the live 5D emblem stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-2xl p-6 sm:p-8 lg:p-10 surface-card-gold">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                {t('hero.eyebrow')}
              </p>

              <BrandLogo variant="full" size="lg" showCorporation />

              <div className="h-px w-full max-w-md gold-hairline" aria-hidden="true" />

              <h1
                id="heading-inicio"
                className="font-display font-semibold tracking-tight text-[#061A40] dark:text-[#F7F4E8] leading-[1.14]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3.25rem)' }}
              >
                {BRAND.corporateMotto[language]}
              </h1>

              <p className="text-sm font-medium tracking-[0.06em] text-[#8A5510] dark:text-[#FFD86A]">
                {BRAND.purposeTagline[language]}
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE] max-w-2xl">
                {t('hero.description')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#nosotros"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/65 transition-corporate whitespace-nowrap shrink-0"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setEmblemModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#061A40]/90 hover:bg-[#06489A] text-[#FFD86A] text-sm font-medium border border-[#D99A24]/55 transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Box className="w-4 h-4" aria-hidden="true" />
                <span>{t('emblem.openModal3d')}</span>
              </button>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/25 text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap shrink-0"
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>

          {/* Right Column: Corporate Meeting Room Photography */}
          <div className="lg:col-span-5 flex">
            <figure className="relative w-full min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden border border-[#D99A24]/50 bg-[#041330] shadow-2xl">
              {!imgFailed ? (
                <img
                  src={BRAND.media.globalStrategy}
                  alt={`${t('hero.boardroomTitle')} — ${BRAND.institutionalName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/40 to-[#041330]">
                  <span className="font-display text-xl text-[#FFD86A]">{BRAND.fullName}</span>
                  <span className="text-xs tracking-[0.2em] text-[#C9CCD0] mt-2">
                    {BRAND.corporation}
                  </span>
                </div>
              )}

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041330]/90 via-[#041330]/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 space-y-1">
                <p className="font-display text-base font-semibold text-[#F7F4E8]">
                  {t('hero.boardroomTitle')}
                </p>
                <p className="text-xs text-[#C9CCD0]">
                  {t('hero.boardroomCaption')}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width structural strip below hero split: 4 corporate foundation pillars + Language/Theme controls */}
        <div className="mt-10 rounded-xl p-5 sm:p-6 surface-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3 text-sm text-[#2B3D5E] dark:text-[#C9CCD0]">
            <div>
              <span className="font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] block">
                01
              </span>
              <span className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                {t('hero.pillars.one')}
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] block">
                02
              </span>
              <span className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                {t('hero.pillars.two')}
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] block">
                03
              </span>
              <span className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                {t('hero.pillars.three')}
              </span>
            </div>
            <div>
              <span className="font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] block">
                04
              </span>
              <span className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                {t('hero.pillars.four')}
              </span>
            </div>
          </div>

          {/* Accessible Language & Appearance Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/18 bg-[#EFECE0] dark:bg-[#0A2352]"
              role="group"
              aria-label={t('hero.controls.language')}
            >
              <Globe
                className="w-3.5 h-3.5 ml-2 mr-1 text-[#536480] dark:text-[#C9CCD0]"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t('hero.controls.theme')}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/18 bg-[#EFECE0] dark:bg-[#0A2352] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                  <span>{t('hero.controls.light')}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#06489A]" aria-hidden="true" />
                  <span>{t('hero.controls.dark')}</span>
                </>
              )}
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={highContrast}
              aria-label={t('hero.controls.highContrastAria')}
              onClick={toggleHighContrast}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
                highContrast
                  ? 'bg-[#FFE37D] text-[#000000] border-[#000000]'
                  : 'border-[#061A40]/15 dark:border-[#C9CCD0]/18 bg-[#EFECE0] dark:bg-[#0A2352] text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24]'
              }`}
            >
              <Contrast className="w-4 h-4" aria-hidden="true" />
              <span>{t('hero.controls.highContrast')}</span>
            </button>

            <button
              type="button"
              onClick={() => dispatchOpenPresentation('cover')}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] border border-[#D99A24]/65 text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer"
            >
              <Presentation className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              <span>{t('presentation.launch')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Corporate Division Filter & Specialized Solutions Explorer */}
        <div
          className="mt-8 rounded-2xl p-6 sm:p-8 surface-card space-y-6"
          aria-labelledby="heading-hero-explorer"
        >
          {/* Explorer Heading & Live Search */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                {t('hero.explorer.kicker')}
              </p>
              <h2
                id="heading-hero-explorer"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-tight"
              >
                {t('hero.explorer.title')}
              </h2>
              <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                {t('hero.explorer.subtitle')}
              </p>
            </div>

            <div className="w-full lg:w-[360px] shrink-0">
              <label htmlFor="hero-division-search" className="sr-only">
                {t('hero.explorer.searchLabel')}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#536480] dark:text-[#C9CCD0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-division-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('hero.explorer.searchPlaceholder')}
                  className="w-full pl-10 pr-10 py-2.5 min-h-[42px] rounded-lg border border-[#061A40]/18 dark:border-[#C9CCD0]/22 bg-[#F7F4E8] dark:bg-[#041330] text-sm text-[#061A40] dark:text-[#F7F4E8] placeholder:text-[#536480]/80 dark:placeholder:text-[#C9CCD0]/65 focus:outline-none focus:border-[#D99A24] transition-corporate"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t('hero.explorer.clearFilters')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Division Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EFECE0]/90 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/25"
            role="tablist"
            aria-label={t('common.division')}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDivisionId === 'all'}
              onClick={() => setSelectedDivisionId('all')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDivisionId === 'all'
                  ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/60'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] border border-transparent'
              }`}
            >
              <span>{t('hero.explorer.allDivisions')}</span>
              <span
                className={`font-mono-tabular text-[11px] ${
                  selectedDivisionId === 'all'
                    ? 'text-[#FFD86A]'
                    : 'text-[#8A5510] dark:text-[#FFD86A]'
                }`}
              >
                {String(CORPORATE_DIVISIONS.length).padStart(2, '0')}
              </span>
            </button>

            {CORPORATE_DIVISIONS.map((div) => {
              const isActive = selectedDivisionId === div.id;
              const shortLabel = getShortDivisionLabel(div);

              return (
                <button
                  key={div.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDivisionId(div.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/60'
                      : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] border border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      isActive ? 'text-[#FFD86A]' : 'text-[#8A5510] dark:text-[#FFD86A]'
                    }`}
                  >
                    {div.index}
                  </span>
                  <span>{shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Unboxed Results Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-b border-[#061A40]/10 dark:border-[#D99A24]/20 pb-3.5 text-xs text-[#536480] dark:text-[#C9CCD0]">
            <div className="flex flex-wrap items-center gap-2 font-mono-tabular">
              <span className="font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {filteredEntries.length}{' '}
                {filteredEntries.length === 1
                  ? t('hero.explorer.showingSingle')
                  : t('hero.explorer.showingPlural')}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {totalMatchingServices}{' '}
                {totalMatchingServices === 1
                  ? t('hero.explorer.serviceSingular')
                  : t('hero.explorer.servicesCount')}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 font-medium text-[#8A5510] dark:text-[#FFD86A] hover:underline whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('hero.explorer.clearFilters')}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => handleJumpToServices('all')}
                className="inline-flex items-center gap-1 font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>{t('hero.explorer.fullCatalogLink')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Filtered Content Presentation */}
          {filteredEntries.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-3">
              <p className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {t('hero.explorer.emptyTitle')}
              </p>
              <p className="text-sm text-[#536480] dark:text-[#C9CCD0] max-w-md mx-auto">
                {t('hero.explorer.emptyBody')}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                <span>{t('hero.explorer.clearFilters')}</span>
              </button>
            </div>
          ) : focusedEntry ? (
            /* Single Division Focused Spotlight View */
            (() => {
              const { division, services } = focusedEntry;
              const title = language === 'es' ? division.nameEs : division.nameEn;
              const subtitle = language === 'es' ? division.subtitleEs : division.subtitleEn;
              const motto = language === 'es' ? division.mottoEs : division.mottoEn;
              const summary = language === 'es' ? division.summaryEs : division.summaryEn;
              const scopeItems = language === 'es' ? division.scopeEs : division.scopeEn;
              const note = language === 'es' ? division.noteEs : division.noteEn;
              const imgSrc = BRAND.media[division.imageKey];
              const failed = Boolean(failedStripImages[division.id]);

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                  <figure className="lg:col-span-5 relative min-h-[260px] lg:min-h-full rounded-xl overflow-hidden border border-[#D99A24]/45 bg-[#041330]">
                    {!failed ? (
                      <img
                        src={imgSrc}
                        alt={`${title} — ${subtitle}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedStripImages((prev) => ({ ...prev, [division.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#041330]" />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#030E24]/92 via-[#030E24]/30 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#FFD86A] font-mono-tabular">
                        <span>{division.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans text-[#C9CCD0]">{subtitle}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#F7F4E8]">
                        {title}
                      </h3>
                      <p className="text-xs italic text-[#FFD86A]">{motto}</p>
                    </figcaption>
                  </figure>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <p className="text-sm sm:text-base leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                        {summary}
                      </p>

                      {services.length > 0 && (
                        <div className="space-y-3 pt-1 border-t border-[#061A40]/10 dark:border-[#D99A24]/20">
                          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                            {t('hero.explorer.activeServiceLabel')}
                          </p>
                          <div className="space-y-3">
                            {services.map((service) => (
                              <div key={service.id} className="space-y-1">
                                <h4 className="font-display text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                                  {language === 'es' ? service.titleEs : service.titleEn}
                                </h4>
                                <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                                  {language === 'es'
                                    ? service.descriptionEs
                                    : service.descriptionEn}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2.5 pt-1 border-t border-[#061A40]/10 dark:border-[#D99A24]/20">
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                          {language === 'es' ? division.scopeHeadingEs : division.scopeHeadingEn}
                        </p>
                        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#061A40] dark:text-[#F7F4E8]">
                          {scopeItems.map((item, idx) => (
                            <li key={item} className="flex items-baseline gap-2.5">
                              <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A] shrink-0">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {note && (
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0] leading-relaxed">
                          {note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/20">
                      <button
                        type="button"
                        onClick={() => handleJumpToServices(division.nameEs)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t('hero.explorer.viewInServices')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleJumpToDivision(division.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/40 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t('hero.explorer.inspectDivision')}</span>
                      </button>

                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>{t('hero.explorer.inquireSolution')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            /* Multi-Division Filtered Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredEntries.map(({ division, services }) => {
                const title = language === 'es' ? division.nameEs : division.nameEn;
                const subtitle = language === 'es' ? division.subtitleEs : division.subtitleEn;
                const scopeItems = (
                  language === 'es' ? division.scopeEs : division.scopeEn
                ).slice(0, 3);
                const primaryService = services[0];
                const imgSrc = BRAND.media[division.imageKey];
                const failed = Boolean(failedStripImages[division.id]);

                return (
                  <article
                    key={division.id}
                    className="group rounded-xl overflow-hidden border border-[#061A40]/14 dark:border-[#D99A24]/28 bg-[#F7F4E8]/85 dark:bg-[#041330]/75 hover:border-[#D99A24] transition-corporate flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedDivisionId(division.id)}
                        className="relative aspect-[16/9] w-full overflow-hidden bg-[#041330] block text-left cursor-pointer"
                      >
                        {!failed ? (
                          <img
                            src={imgSrc}
                            alt={`${title} — ${subtitle}`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedStripImages((prev) => ({
                                ...prev,
                                [division.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-corporate"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#041330]" />
                        )}
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#030E24]/92 via-[#030E24]/30 to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 px-4 py-3 space-y-0.5">
                          <div className="flex items-center gap-2 text-[11px] text-[#C9CCD0]">
                            <span className="font-mono-tabular font-semibold text-[#FFD86A]">
                              {division.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{subtitle}</span>
                          </div>
                          <h3 className="font-display text-sm font-semibold text-[#F7F4E8] leading-snug line-clamp-1">
                            {title}
                          </h3>
                        </div>
                      </button>

                      <div className="p-4 sm:p-5 space-y-3">
                        {primaryService ? (
                          <div className="space-y-1">
                            <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                              {language === 'es'
                                ? primaryService.titleEs
                                : primaryService.titleEn}
                            </p>
                            <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0] line-clamp-2">
                              {language === 'es'
                                ? primaryService.descriptionEs
                                : primaryService.descriptionEn}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0] line-clamp-3">
                            {language === 'es' ? division.summaryEs : division.summaryEn}
                          </p>
                        )}

                        <ul className="pt-2.5 border-t border-[#061A40]/10 dark:border-[#D99A24]/18 space-y-1 text-xs text-[#2B3D5E] dark:text-[#E2E6EE]">
                          {scopeItems.map((scope, idx) => (
                            <li key={scope} className="flex items-baseline gap-2">
                              <span className="font-mono-tabular text-[11px] text-[#8A5510] dark:text-[#FFD86A] shrink-0">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span className="line-clamp-1">{scope}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 py-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/18 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleJumpToServices(division.nameEs)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <span>{t('hero.explorer.viewInServices')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleJumpToDivision(division.id)}
                        className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] whitespace-nowrap cursor-pointer"
                      >
                        {t('hero.explorer.inspectDivision')}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <EmblemAnatomyModal
        open={emblemModalOpen}
        onClose={() => setEmblemModalOpen(false)}
      />
    </section>
  );
}
