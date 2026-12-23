import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import {
  CreationCategoryId,
  CreationDivisionId,
  CreationProfileId,
  SIGNATURE_CREATIONS_CATALOG,
  SignatureCreationItem,
} from '../../config/demoData';
import { useApp } from '../../context/AppContext';

type DivisionFilterValue = 'all' | CreationDivisionId;
type CategoryFilterValue = 'all' | CreationCategoryId;
type ProfileFilterValue = 'all' | CreationProfileId;

interface DivisionCreationsGalleryProps {
  syncedDivisionId?: string;
}

const CATEGORY_OPTIONS: {
  id: CreationCategoryId;
  divisionId: CreationDivisionId;
  labelEs: string;
  labelEn: string;
}[] = [
  {
    id: 'haute-parfumerie',
    divisionId: 'divine-maison',
    labelEs: 'Alta Perfumería',
    labelEn: 'Haute Perfumery',
  },
  {
    id: 'sensory-luxury',
    divisionId: 'divine-maison',
    labelEs: 'Experiencias de Lujo',
    labelEn: 'Luxury Experiences',
  },
  {
    id: 'essential-oils',
    divisionId: 'universal-wellness',
    labelEs: 'Aceites Esenciales',
    labelEn: 'Essential Oils',
  },
  {
    id: 'herbal-blends',
    divisionId: 'universal-wellness',
    labelEs: 'Mezclas Herbales',
    labelEn: 'Herbal Blends',
  },
  {
    id: 'body-care',
    divisionId: 'universal-wellness',
    labelEs: 'Cuidado Corporal',
    labelEn: 'Body Care',
  },
];

const PROFILE_OPTIONS: {
  id: CreationProfileId;
  labelEs: string;
  labelEn: string;
}[] = [
  { id: 'amber-spice', labelEs: 'Ámbar y especias', labelEn: 'Amber & Spices' },
  { id: 'floral-aquatic', labelEs: 'Floral y acuático', labelEn: 'Floral & Aquatic' },
  { id: 'woody-resin', labelEs: 'Maderas y resinas', labelEn: 'Woods & Resins' },
  { id: 'botanical-calm', labelEs: 'Botánico y calmante', labelEn: 'Botanical & Calming' },
  { id: 'citrus-vitality', labelEs: 'Cítrico y vitalidad', labelEn: 'Citrus & Vitality' },
];

export function DivisionCreationsGallery({
  syncedDivisionId,
}: DivisionCreationsGalleryProps) {
  const { language, t } = useApp();
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilterValue>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilterValue>('all');
  const [profileFilter, setProfileFilter] = useState<ProfileFilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Sync automatically when user selects Divine Maison or Universal Wellness above
  useEffect(() => {
    if (
      syncedDivisionId === 'divine-maison' ||
      syncedDivisionId === 'universal-wellness'
    ) {
      setDivisionFilter(syncedDivisionId);
      setCategoryFilter((prev) => {
        if (prev === 'all') return 'all';
        const match = CATEGORY_OPTIONS.find((c) => c.id === prev);
        return match && match.divisionId === syncedDivisionId ? prev : 'all';
      });
    }
  }, [syncedDivisionId]);

  const availableCategories = useMemo(() => {
    if (divisionFilter === 'all') return CATEGORY_OPTIONS;
    return CATEGORY_OPTIONS.filter((c) => c.divisionId === divisionFilter);
  }, [divisionFilter]);

  const availableProfiles = useMemo(() => {
    const scopeItems =
      divisionFilter === 'all'
        ? SIGNATURE_CREATIONS_CATALOG
        : SIGNATURE_CREATIONS_CATALOG.filter((item) => item.divisionId === divisionFilter);
    const present = new Set(scopeItems.map((item) => item.profileId));
    return PROFILE_OPTIONS.filter((p) => present.has(p.id));
  }, [divisionFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIGNATURE_CREATIONS_CATALOG.filter((item) => {
      if (divisionFilter !== 'all' && item.divisionId !== divisionFilter) {
        return false;
      }
      if (categoryFilter !== 'all' && item.categoryId !== categoryFilter) {
        return false;
      }
      if (profileFilter !== 'all' && item.profileId !== profileFilter) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        item.nameEs,
        item.nameEn,
        item.categoryEs,
        item.categoryEn,
        item.profileEs,
        item.profileEn,
        item.summaryEs,
        item.summaryEn,
        item.storyEs,
        item.storyEn,
        ...item.notesOrLayers.flatMap((n) => [n.valueEs, n.valueEn]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [divisionFilter, categoryFilter, profileFilter, searchQuery]);

  const divisionCounts = useMemo(
    () => ({
      all: SIGNATURE_CREATIONS_CATALOG.length,
      'divine-maison': SIGNATURE_CREATIONS_CATALOG.filter(
        (i) => i.divisionId === 'divine-maison'
      ).length,
      'universal-wellness': SIGNATURE_CREATIONS_CATALOG.filter(
        (i) => i.divisionId === 'universal-wellness'
      ).length,
    }),
    []
  );

  const hasActiveFilters =
    divisionFilter !== 'all' ||
    categoryFilter !== 'all' ||
    profileFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setDivisionFilter('all');
    setCategoryFilter('all');
    setProfileFilter('all');
    setSearchQuery('');
  };

  const handleSelectDivision = (next: DivisionFilterValue) => {
    setDivisionFilter(next);
    if (next !== 'all' && categoryFilter !== 'all') {
      const cat = CATEGORY_OPTIONS.find((c) => c.id === categoryFilter);
      if (cat && cat.divisionId !== next) {
        setCategoryFilter('all');
      }
    }
    if (next !== 'all' && profileFilter !== 'all') {
      const hasProfile = SIGNATURE_CREATIONS_CATALOG.some(
        (item) => item.divisionId === next && item.profileId === profileFilter
      );
      if (!hasProfile) {
        setProfileFilter('all');
      }
    }
  };

  const activeModalIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const activeModalItem: SignatureCreationItem | null =
    activeModalIndex >= 0 ? filteredItems[activeModalIndex] : null;

  const closeModal = useCallback(() => setSelectedId(null), []);

  const stepModal = useCallback(
    (delta: number) => {
      if (filteredItems.length === 0) return;
      setSelectedId((prev) => {
        const idx = filteredItems.findIndex((item) => item.id === prev);
        if (idx < 0) return filteredItems[0].id;
        const nextIdx = (idx + delta + filteredItems.length) % filteredItems.length;
        return filteredItems[nextIdx].id;
      });
    },
    [filteredItems]
  );

  useEffect(() => {
    if (!activeModalItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepModal(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepModal(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModalItem, closeModal, stepModal]);

  const handleInquireClick = () => {
    closeModal();
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="galeria-creaciones"
      className="pt-12 border-t border-[#061A40]/12 dark:border-[#D99A24]/25 space-y-8 scroll-mt-20"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
            {t('creations.kicker')}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {t('creations.title')}
          </h3>
          <p className="text-sm sm:text-base text-[#2B3D5E] dark:text-[#E2E6EE] leading-relaxed">
            {t('creations.subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#536480] dark:text-[#C9CCD0] shrink-0">
          <span className="font-mono-tabular font-semibold text-[#8A5510] dark:text-[#FFD86A]">
            {String(filteredItems.length).padStart(2, '0')} /{' '}
            {String(SIGNATURE_CREATIONS_CATALOG.length).padStart(2, '0')}
          </span>
          <span>{t('creations.resultsCount')}</span>
        </div>
      </div>

      {/* Dynamic Multi-Facet Filter Console */}
      <div className="rounded-2xl p-5 sm:p-6 surface-card space-y-5">
        {/* Row 1: Primary House Tabs + Live Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t('creations.title')}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#D99A24]/25"
          >
            {(
              [
                {
                  id: 'all',
                  label: `${t('creations.allHouses')} (${String(divisionCounts.all).padStart(2, '0')})`,
                },
                {
                  id: 'divine-maison',
                  label: `${t('creations.houseMaison')} (${String(divisionCounts['divine-maison']).padStart(2, '0')})`,
                },
                {
                  id: 'universal-wellness',
                  label: `${t('creations.houseWellness')} (${String(divisionCounts['universal-wellness']).padStart(2, '0')})`,
                },
              ] as { id: DivisionFilterValue; label: string }[]
            ).map((tab) => {
              const active = divisionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectDivision(tab.id)}
                  className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#06489A] text-[#F7F4E8] shadow-sm'
                      : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#536480] dark:text-[#98A9C4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('creations.searchPlaceholder')}
              aria-label={t('creations.searchPlaceholder')}
              className="w-full pl-10 pr-9 py-2.5 min-h-[42px] rounded-lg text-xs sm:text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/18 dark:border-[#C9CCD0]/22 placeholder:text-[#536480] dark:placeholder:text-[#98A9C4] focus:border-[#0874D5] focus:outline-none transition-corporate"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('creations.resetFilters')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Dynamic Category & Sensory Profile Filters */}
        <div className="pt-4 border-t border-[#061A40]/10 dark:border-[#C9CCD0]/14 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-wrap">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#536480] dark:text-[#98A9C4] shrink-0">
              {t('creations.categoryLabel')}:
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('creations.categoryLabel')}>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                aria-pressed={categoryFilter === 'all'}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate whitespace-nowrap cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/75'
                    : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/18 hover:border-[#D99A24]/60'
                }`}
              >
                {t('creations.allCategories')}
              </button>
              {availableCategories.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/75'
                        : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/18 hover:border-[#D99A24]/60'
                    }`}
                  >
                    {language === 'es' ? cat.labelEs : cat.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-wrap">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#536480] dark:text-[#98A9C4] shrink-0">
              {t('creations.profileLabel')}:
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('creations.profileLabel')}>
              <button
                type="button"
                onClick={() => setProfileFilter('all')}
                aria-pressed={profileFilter === 'all'}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate whitespace-nowrap cursor-pointer ${
                  profileFilter === 'all'
                    ? 'bg-[#8A5510] dark:bg-[#D99A24] text-[#F7F4E8] dark:text-[#061A40] border-transparent'
                    : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/18 hover:border-[#D99A24]/60'
                }`}
              >
                {t('creations.allProfiles')}
              </button>
              {availableProfiles.map((prof) => {
                const active = profileFilter === prof.id;
                return (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => setProfileFilter(prof.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-corporate whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#8A5510] dark:bg-[#D99A24] text-[#F7F4E8] dark:text-[#061A40] border-transparent'
                        : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/18 hover:border-[#D99A24]/60'
                    }`}
                  >
                    {language === 'es' ? prof.labelEs : prof.labelEn}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#8A5510] dark:text-[#FFD86A] hover:underline whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('creations.resetFilters')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Creations Exhibition Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl p-10 text-center surface-card space-y-4">
          <h4 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {t('creations.emptyTitle')}
          </h4>
          <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] max-w-md mx-auto">
            {t('creations.emptyBody')}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('creations.resetFilters')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const name = language === 'es' ? item.nameEs : item.nameEn;
            const category = language === 'es' ? item.categoryEs : item.categoryEn;
            const profile = language === 'es' ? item.profileEs : item.profileEn;
            const format = language === 'es' ? item.formatEs : item.formatEn;
            const summary = language === 'es' ? item.summaryEs : item.summaryEn;
            const imgSrc = BRAND.media[item.imageKey];
            const broken = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className="group rounded-2xl overflow-hidden surface-card hover:border-[#D99A24]/70 hover:-translate-y-0.5 transition-corporate flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-label={`${name} — ${t('creations.openDetail')}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#041330] block text-left cursor-pointer border-b border-[#061A40]/10 dark:border-[#D99A24]/20"
                  >
                    {!broken ? (
                      <img
                        src={imgSrc}
                        alt={name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-corporate"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330] font-display text-[#FFD86A]">
                        {name}
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#030E24]/75 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#041330]/88 border border-[#D99A24]/50 text-[#FFD86A] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-corporate">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="absolute bottom-3 left-4 font-mono-tabular text-[11px] font-semibold text-[#FFD86A]">
                      {item.index} · {category}
                    </span>
                  </button>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#536480] dark:text-[#C9CCD0]">
                      <span>{item.divisionLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8A5510] dark:text-[#FFD86A] font-medium">
                        {profile}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                      {name}
                    </h4>

                    <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                      {summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#061A40]/10 dark:border-[#C9CCD0]/12 flex items-center justify-between gap-3">
                  <span className="font-mono-tabular text-[11px] text-[#536480] dark:text-[#98A9C4] truncate">
                    {format}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t('creations.openDetail')}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Creation Sensory Dossier Modal */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'es' ? activeModalItem.nameEs : activeModalItem.nameEn}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030E26]/95"
        >
          <div className="fixed inset-0" aria-hidden="true" onClick={closeModal} />

          <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#D99A24]/55 bg-[#051535] text-[#F7F4E8] shadow-2xl">
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 border-b border-[#D99A24]/25 bg-[#061A40]">
              <div className="min-w-0">
                <p className="text-[11px] font-mono-tabular text-[#FFD86A]">
                  {activeModalItem.index} · {activeModalItem.divisionLabel} ·{' '}
                  {language === 'es'
                    ? activeModalItem.categoryEs
                    : activeModalItem.categoryEn}
                </p>
                <h4 className="font-display text-base sm:text-xl font-semibold text-[#F7F4E8] truncate">
                  {language === 'es' ? activeModalItem.nameEs : activeModalItem.nameEn}
                </h4>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label={t('creations.closeDetail')}
                className="p-2 rounded-lg text-[#C9CCD0] hover:text-[#F7F4E8] hover:bg-white/10 transition-corporate cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Split Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 bg-[#041330] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#D99A24]/25">
                <img
                  src={BRAND.media[activeModalItem.imageKey]}
                  alt={language === 'es' ? activeModalItem.nameEs : activeModalItem.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[52vh] lg:max-h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-7 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C9CCD0]">
                    <span className="font-mono-tabular text-[#FFD86A]">
                      {language === 'es'
                        ? activeModalItem.formatEs
                        : activeModalItem.formatEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {language === 'es'
                        ? activeModalItem.profileEs
                        : activeModalItem.profileEn}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#E2E6EE]">
                    {language === 'es' ? activeModalItem.storyEs : activeModalItem.storyEn}
                  </p>

                  {/* Olfactory Pyramid or Botanical Composition */}
                  <div className="pt-4 border-t border-[#D99A24]/25 space-y-3">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#FFD86A]">
                      {activeModalItem.divisionId === 'divine-maison'
                        ? t('creations.pyramidTitle')
                        : t('creations.ritualTitle')}
                    </p>
                    <dl className="space-y-2.5">
                      {activeModalItem.notesOrLayers.map((layer) => (
                        <div
                          key={layer.labelEs}
                          className="rounded-lg p-3 bg-[#041330]/90 border border-[#C9CCD0]/15"
                        >
                          <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFD86A]">
                            {language === 'es' ? layer.labelEs : layer.labelEn}
                          </dt>
                          <dd className="text-xs sm:text-sm text-[#E2E6EE] mt-0.5 leading-relaxed">
                            {language === 'es' ? layer.valueEs : layer.valueEn}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <p className="text-xs text-[#98A9C4] leading-relaxed">
                    {language === 'es'
                      ? activeModalItem.craftNoteEs
                      : activeModalItem.craftNoteEn}
                  </p>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-[#D99A24]/25 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepModal(-1)}
                      aria-label={t('emblem.previous')}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>{t('emblem.previous')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepModal(1)}
                      aria-label={t('emblem.next')}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      <span>{t('emblem.next')}</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleInquireClick}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] border border-[#D99A24]/65 text-xs font-medium text-[#F7F4E8] transition-corporate whitespace-nowrap cursor-pointer"
                  >
                    <span>{t('creations.inquireCta')}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
