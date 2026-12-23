import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Frame,
  Grid,
  Images,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import {
  FOUNDATION_MIRACLE_GALLERY,
  FoundationGalleryTopic,
  GalleryPhotoItem,
} from '../../config/demoData';
import { useApp } from '../../context/AppContext';

type GalleryTopicFilter = 'all' | FoundationGalleryTopic;
type GalleryViewMode = 'showcase' | 'wall' | 'grid';

const TOPIC_FILTERS: Array<{
  id: GalleryTopicFilter;
  labelKey: string;
}> = [
  { id: 'all', labelKey: 'council.filterAll' },
  { id: 'excursions', labelKey: 'council.filterExcursions' },
  { id: 'clowns-joy', labelKey: 'council.filterClowns' },
  { id: 'recreation', labelKey: 'council.filterRecreation' },
  { id: 'dignity-care', labelKey: 'council.filterCare' },
];

export function FoundationInteractiveGallery() {
  const { language, t } = useApp();
  const [activeTopic, setActiveTopic] = useState<GalleryTopicFilter>('all');
  const [viewMode, setViewMode] = useState<GalleryViewMode>('showcase');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeTopic === 'all') return FOUNDATION_MIRACLE_GALLERY;
    return FOUNDATION_MIRACLE_GALLERY.filter((item) => item.topic === activeTopic);
  }, [activeTopic]);

  const safeActiveIndex =
    filteredPhotos.length > 0 ? Math.min(activeIndex, filteredPhotos.length - 1) : 0;
  const activePhoto: GalleryPhotoItem | undefined = filteredPhotos[safeActiveIndex];

  const handleTopicChange = (topic: GalleryTopicFilter) => {
    setActiveTopic(topic);
    setActiveIndex(0);
    setIsPlaying(false);
    setLightboxIndex(null);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const stepShowcase = useCallback(
    (delta: number) => {
      if (filteredPhotos.length === 0) return;
      setActiveIndex((prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length);
    },
    [filteredPhotos.length]
  );

  const stepLightbox = useCallback(
    (delta: number) => {
      if (filteredPhotos.length === 0) return;
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + delta + filteredPhotos.length) % filteredPhotos.length
      );
    },
    [filteredPhotos.length]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Optional user-initiated slideshow tour (respects reduced motion if toggled off)
  useEffect(() => {
    if (!isPlaying || viewMode !== 'showcase' || filteredPhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredPhotos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, viewMode, filteredPhotos.length]);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const formatTwoDigits = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="space-y-6">
      {/* Header & View Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {t('council.wallTitle')}
          </h3>
          <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
            {t('council.wallSubtitle')}
          </p>
        </div>

        {/* 3-Mode Gallery Switcher: Interactive Carousel / Framed Wall / Editorial Grid */}
        <div
          role="tablist"
          aria-label={t('council.wallTitle')}
          className="inline-flex flex-wrap p-1 rounded-lg border border-[#061A40]/15 dark:border-[#D99A24]/35 bg-[#EFECE0] dark:bg-[#041330] self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'showcase'}
            onClick={() => setViewMode('showcase')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
              viewMode === 'showcase'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
            }`}
          >
            <Images className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('council.tabShowcase')}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'wall'}
            onClick={() => {
              setViewMode('wall');
              setIsPlaying(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
              viewMode === 'wall'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
            }`}
          >
            <Frame className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('council.tabWall')}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'grid'}
            onClick={() => {
              setViewMode('grid');
              setIsPlaying(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
            }`}
          >
            <Grid className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('council.tabGrid')}</span>
          </button>
        </div>
      </div>

      {/* Thematic Filter Bar (Clean Hairline Tabs — Zero Pill Enclosure) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#061A40]/12 dark:border-[#D99A24]/25">
        <div
          role="group"
          aria-label={
            language === 'es'
              ? 'Filtrar galería de la Fundación por actividad'
              : 'Filter Foundation gallery by activity'
          }
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {TOPIC_FILTERS.map((filter) => {
            const isSelected = activeTopic === filter.id;
            const count =
              filter.id === 'all'
                ? FOUNDATION_MIRACLE_GALLERY.length
                : FOUNDATION_MIRACLE_GALLERY.filter((p) => p.topic === filter.id).length;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleTopicChange(filter.id)}
                className={`pb-3 text-xs sm:text-[13px] font-medium border-b-2 transition-corporate cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#D99A24] text-[#061A40] dark:text-[#FFD86A]'
                    : 'border-transparent text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                {t(filter.labelKey)}
                {filter.id !== 'all' && (
                  <span className="ml-1.5 font-mono-tabular text-[11px] opacity-75">
                    ({formatTwoDigits(count)})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <span className="pb-3 font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A]">
          {formatTwoDigits(filteredPhotos.length)}{' '}
          {language === 'es' ? 'fotografías' : 'photographs'}
        </span>
      </div>

      {/* MODE 1: INTERACTIVE SHOWCASE CAROUSEL + FILMSTRIP */}
      {viewMode === 'showcase' && activePhoto && (
        <div className="rounded-2xl overflow-hidden surface-card-gold p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Main Stage Photograph */}
            <div className="lg:col-span-7 relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D99A24]/45 bg-[#041330] group">
              {!failedImages[activePhoto.id] ? (
                <img
                  src={BRAND.media[activePhoto.imageKey]}
                  alt={language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activePhoto.id)}
                  className="w-full h-full object-cover transition-corporate"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#FFD86A] font-display">
                  {language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
                </div>
              )}

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041330]/70 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Top-Right Fullscreen Trigger */}
              <button
                type="button"
                onClick={() => setLightboxIndex(safeActiveIndex)}
                aria-label={t('council.expandPhoto')}
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#041330]/85 hover:bg-[#06489A] border border-[#D99A24]/55 text-xs font-medium text-[#FFD86A] transition-corporate cursor-pointer"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t('council.expandPhoto')}</span>
              </button>

              {/* Stage Prev / Next Overlay Controls */}
              {filteredPhotos.length > 1 && (
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        stepShowcase(-1);
                      }}
                      aria-label={t('emblem.previous')}
                      className="w-9 h-9 rounded-lg bg-[#041330]/85 hover:bg-[#06489A] border border-[#D99A24]/55 text-[#F7F4E8] flex items-center justify-center transition-corporate cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        stepShowcase(1);
                      }}
                      aria-label={t('emblem.next')}
                      className="w-9 h-9 rounded-lg bg-[#041330]/85 hover:bg-[#06489A] border border-[#D99A24]/55 text-[#F7F4E8] flex items-center justify-center transition-corporate cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-[#041330]/85 border border-[#D99A24]/40 font-mono-tabular text-[11px] text-[#FFD86A]">
                    {formatTwoDigits(safeActiveIndex + 1)} / {formatTwoDigits(filteredPhotos.length)}
                  </span>
                </div>
              )}
            </div>

            {/* Editorial Story Panel & Playback Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs border-b border-[#061A40]/12 dark:border-[#D99A24]/25 pb-3">
                  <span className="font-mono-tabular font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                    {activePhoto.frameTag || `Fig. ${activePhoto.index}`}
                  </span>
                  <span className="text-[#536480] dark:text-[#C9CCD0] text-right">
                    {language === 'es' ? activePhoto.categoryEs : activePhoto.categoryEn}
                  </span>
                </div>

                <h4 className="font-display text-2xl sm:text-[26px] font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                  {language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
                </h4>

                {(activePhoto.audienceEs || activePhoto.audienceEn) && (
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#8A5510] dark:text-[#FFD86A]">
                    {language === 'es' ? activePhoto.audienceEs : activePhoto.audienceEn}
                  </p>
                )}

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                  {language === 'es' ? activePhoto.captionEs : activePhoto.captionEn}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#061A40]/12 dark:border-[#D99A24]/25">
                <div className="flex flex-wrap items-center gap-2.5">
                  {filteredPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/45 bg-[#FCFBF6]/80 dark:bg-[#041330]/80 hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                          <span>{t('council.pauseSlideshow')}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                          <span>{t('council.playSlideshow')}</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(safeActiveIndex)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] border border-[#D99A24]/60 text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                    <span>{t('council.expandPhoto')}</span>
                  </button>
                </div>

                <p className="text-[11px] text-[#536480] dark:text-[#C9CCD0]">
                  {t('council.corpGalleryHint')}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Thumbnail Filmstrip */}
          <div className="pt-4 border-t border-[#061A40]/12 dark:border-[#D99A24]/25">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {filteredPhotos.map((photo, idx) => {
                const isSelected = idx === safeActiveIndex;
                const title = language === 'es' ? photo.titleEs : photo.titleEn;

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    aria-current={isSelected ? 'true' : undefined}
                    aria-label={title}
                    className={`group text-left rounded-lg overflow-hidden border transition-corporate cursor-pointer ${
                      isSelected
                        ? 'border-[#D99A24] ring-2 ring-[#FFD86A]/45 bg-[#06489A]/15'
                        : 'border-[#061A40]/15 dark:border-[#C9CCD0]/20 opacity-75 hover:opacity-100 hover:border-[#D99A24]/60'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#041330] overflow-hidden">
                      {!failedImages[photo.id] ? (
                        <img
                          src={BRAND.media[photo.imageKey]}
                          alt={title}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(photo.id)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-corporate"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-2 text-[10px] text-[#FFD86A] text-center">
                          {photo.index}
                        </div>
                      )}
                    </div>
                    <div className="px-2 py-1.5 bg-[#FCFBF6]/85 dark:bg-[#041330]/90">
                      <p className="text-[11px] font-medium text-[#061A40] dark:text-[#F7F4E8] truncate">
                        {photo.index}. {title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: ARCHITECTURAL FRAMED WALL OF MIRACLES */}
      {viewMode === 'wall' && (
        <div className="rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#D99A24]/45 bg-[#EAE4D3]/92 dark:bg-[#041330]/92 shadow-inner space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 text-xs">
            <span className="font-display font-semibold tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {language === 'es'
                ? 'Galería en la Pared · Casa de la Fundación'
                : 'Gallery Wall · Foundation Sanctuary'}
            </span>
            <span className="text-[#536480] dark:text-[#C9CCD0]">
              {t('council.corpGalleryHint')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredPhotos.map((photo, idx) => {
              const src = BRAND.media[photo.imageKey];
              const title = language === 'es' ? photo.titleEs : photo.titleEn;
              const category = language === 'es' ? photo.categoryEs : photo.categoryEn;
              const caption = language === 'es' ? photo.captionEs : photo.captionEn;

              return (
                <figure key={photo.id} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${title} — ${t('council.corpGalleryHint')}`}
                    className="w-full text-left group cursor-pointer block rounded-lg p-3 sm:p-4 bg-[#FCFBF6] dark:bg-[#0B224B] border-2 border-[#D99A24]/75 shadow-lg hover:border-[#FFD86A] transition-corporate"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#061A40]/15 dark:border-[#D99A24]/30 bg-[#041330]">
                      {!failedImages[photo.id] ? (
                        <img
                          src={src}
                          alt={title}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(photo.id)}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-corporate"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#FFD86A] font-display">
                          {title}
                        </div>
                      )}
                      <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-md bg-[#041330]/85 border border-[#D99A24]/50 text-[#FFD86A] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-corporate">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <figcaption className="mx-auto max-w-md rounded-lg px-4 py-3 border border-[#D99A24]/40 bg-[#FCFBF6]/90 dark:bg-[#061A40]/90 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono-tabular text-[#8A5510] dark:text-[#FFD86A]">
                        {photo.frameTag || `Fig. ${photo.index}`}
                      </span>
                      <span className="text-[#536480] dark:text-[#C9CCD0] truncate">
                        {category}
                      </span>
                    </div>
                    <p className="font-display text-sm sm:text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                      {title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                      {caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 3: CLEAN EDITORIAL GRID */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, idx) => {
            const src = BRAND.media[photo.imageKey];
            const title = language === 'es' ? photo.titleEs : photo.titleEn;
            const category = language === 'es' ? photo.categoryEs : photo.categoryEn;
            const caption = language === 'es' ? photo.captionEs : photo.captionEn;

            return (
              <article
                key={photo.id}
                className="rounded-2xl overflow-hidden surface-card hover:border-[#D99A24]/60 transition-corporate flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${title} — ${t('council.corpGalleryHint')}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#041330] group cursor-pointer text-left"
                >
                  {!failedImages[photo.id] ? (
                    <img
                      src={src}
                      alt={title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(photo.id)}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-corporate"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#FFD86A] font-display">
                      {title}
                    </div>
                  )}
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#041330]/85 border border-[#D99A24]/45 text-[#FFD86A] flex items-center justify-center">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 space-y-2 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#536480] dark:text-[#C9CCD0]">
                    <span className="truncate">{category}</span>
                    <span className="font-mono-tabular text-[#8A5510] dark:text-[#FFD86A] shrink-0">
                      Fig. {photo.index}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                    {caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* High-Resolution Foundation Lightbox Modal */}
      {lightboxIndex !== null && activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'es' ? activeLightboxItem.titleEs : activeLightboxItem.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030E26]/95"
        >
          <div className="fixed inset-0" aria-hidden="true" onClick={closeLightbox} />

          <div className="relative z-10 w-full max-w-5xl rounded-2xl overflow-hidden border border-[#D99A24]/55 bg-[#051535] text-[#F7F4E8] shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#D99A24]/25 bg-[#061A40]">
              <div className="min-w-0">
                <p className="text-[11px] font-mono-tabular text-[#FFD86A]">
                  {formatTwoDigits(lightboxIndex + 1)} / {formatTwoDigits(filteredPhotos.length)}{' '}
                  · {language === 'es' ? activeLightboxItem.categoryEs : activeLightboxItem.categoryEn}
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F7F4E8] truncate">
                  {language === 'es' ? activeLightboxItem.titleEs : activeLightboxItem.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t('council.lightboxClose')}
                className="p-2 rounded-lg text-[#C9CCD0] hover:text-[#F7F4E8] hover:bg-white/10 transition-corporate cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#041330] flex items-center justify-center max-h-[62vh] overflow-hidden">
              <img
                src={BRAND.media[activeLightboxItem.imageKey]}
                alt={language === 'es' ? activeLightboxItem.titleEs : activeLightboxItem.titleEn}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-[#D99A24]/25 bg-[#061A40]">
              <p className="text-xs sm:text-sm text-[#E2E6EE] leading-relaxed">
                {language === 'es' ? activeLightboxItem.captionEs : activeLightboxItem.captionEn}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label={t('emblem.previous')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t('emblem.previous')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label={t('emblem.next')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] border border-[#D99A24]/60 text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                >
                  <span>{t('emblem.next')}</span>
                  <ChevronRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
