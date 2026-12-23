import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  LayoutGrid,
  Mail,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BRAND, INSTITUTIONAL_CHARTER } from '../../config/brand';
import { CORPORATE_DIVISIONS, DivisionTemplate } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../ui/BrandLogo';

export type PresentationChapter = 'cover' | 'divisions' | 'manifesto';

interface PresentationSlide {
  id: string;
  chapter: PresentationChapter;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  division?: DivisionTemplate;
  divisionNumber?: number;
}

const AUTOPLAY_INTERVAL_MS = 8500;

export const OPEN_PRESENTATION_EVENT = 'ellohiwm:open-presentation';

export function dispatchOpenPresentation(slideId?: string) {
  window.dispatchEvent(
    new CustomEvent(OPEN_PRESENTATION_EVENT, {
      detail: slideId ? { slideId } : {},
    })
  );
}

export function CorporatePresentationModal() {
  const { language, setLanguage, t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeEthicsIndex, setActiveEthicsIndex] = useState<number>(0);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);

  const slides = useMemo<PresentationSlide[]>(() => {
    const coverSlide: PresentationSlide = {
      id: 'cover',
      chapter: 'cover',
      titleEs: BRAND.fullName,
      titleEn: BRAND.fullName,
      subtitleEs: BRAND.corporation,
      subtitleEn: BRAND.corporation,
    };

    const divisionSlides: PresentationSlide[] = CORPORATE_DIVISIONS.map((division, idx) => ({
      id: `division-${division.id}`,
      chapter: 'divisions',
      titleEs: division.nameEs,
      titleEn: division.nameEn,
      subtitleEs: division.subtitleEs,
      subtitleEn: division.subtitleEn,
      division,
      divisionNumber: idx + 1,
    }));

    const manifestoSlides: PresentationSlide[] = [
      {
        id: 'manifesto-vision',
        chapter: 'manifesto',
        titleEs: 'Visión Global Corporativa',
        titleEn: 'Global Corporate Vision',
        subtitleEs: 'Tres pilares del horizonte internacional',
        subtitleEn: 'Three pillars of our international horizon',
      },
      {
        id: 'manifesto-ethics',
        chapter: 'manifesto',
        titleEs: 'Carta de Compromiso Ético Universal',
        titleEn: 'Universal Ethical Commitment Charter',
        subtitleEs: 'Cinco cláusulas vinculantes de integridad',
        subtitleEn: 'Five binding clauses of institutional integrity',
      },
      {
        id: 'manifesto-oath',
        chapter: 'manifesto',
        titleEs: 'Juramento de Propósito Institucional',
        titleEn: 'Institutional Oath of Purpose',
        subtitleEs: 'Compromiso permanente con la humanidad y la Tierra',
        subtitleEn: 'Enduring commitment to humanity and Earth',
      },
    ];

    return [coverSlide, ...divisionSlides, ...manifestoSlides];
  }, []);

  const totalSlides = slides.length;
  const currentSlide = slides[activeIndex] || slides[0];

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setIsAutoPlaying(false);
    setShowOverview(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    const prev = previousFocusRef.current;
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const goToIndex = useCallback(
    (idx: number) => {
      const clamped = ((idx % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(clamped);
      setShowOverview(false);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToChapter = useCallback(
    (chapter: PresentationChapter) => {
      const targetIdx = slides.findIndex((s) => s.chapter === chapter);
      if (targetIdx >= 0) {
        goToIndex(targetIdx);
      }
    },
    [slides, goToIndex]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const target = modalRef.current || document.documentElement;
        if (target.requestFullscreen) {
          await target.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Safe fallback when preview iframe disallows native Fullscreen API
    }
  }, []);

  // Listen for global launch event from Hero, Divisions, and Manifesto sections
  useEffect(() => {
    const onOpenPresentation = (event: Event) => {
      const custom = event as CustomEvent<{ slideId?: string }>;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const requestedId = custom.detail?.slideId;
      if (requestedId) {
        const foundIdx = slides.findIndex((s) => s.id === requestedId);
        setActiveIndex(foundIdx >= 0 ? foundIdx : 0);
      } else {
        setActiveIndex(0);
      }
      setShowOverview(false);
      setIsAutoPlaying(false);
      setIsOpen(true);
    };

    window.addEventListener(OPEN_PRESENTATION_EVENT, onOpenPresentation as EventListener);
    return () =>
      window.removeEventListener(OPEN_PRESENTATION_EVENT, onOpenPresentation as EventListener);
  }, [slides]);

  // Lock body scroll and focus modal when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modalRef.current?.focus());

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Reset stage scroll top whenever slide changes
  useEffect(() => {
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  // Track native Fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard navigation while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (event.key === 'Escape') {
        event.preventDefault();
        if (showOverview) {
          setShowOverview(false);
        } else {
          handleClose();
        }
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        if (showOverview) return;
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        if (showOverview) return;
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === 'Home') {
        event.preventDefault();
        goToIndex(0);
        return;
      }

      if (event.key === 'End') {
        event.preventDefault();
        goToIndex(totalSlides - 1);
        return;
      }

      if (event.key === 'p' || event.key === 'P') {
        event.preventDefault();
        setIsAutoPlaying((prev) => !prev);
        return;
      }

      if (event.key === 'g' || event.key === 'G') {
        event.preventDefault();
        setShowOverview((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, showOverview, handleClose, goNext, goPrev, goToIndex, totalSlides]);

  // Auto-play timer (pauses while overview grid is open)
  useEffect(() => {
    if (!isOpen || !isAutoPlaying || showOverview) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isOpen, isAutoPlaying, showOverview, totalSlides]);

  const handleJumpToSection = (sectionId: string, divisionId?: string) => {
    handleClose();
    if (divisionId) {
      window.dispatchEvent(
        new CustomEvent('ellohiwm:select-division', { detail: { divisionId } })
      );
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1 || showOverview) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dy) < 60) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  if (!isOpen) return null;

  const progressRatio = (activeIndex + 1) / totalSlides;
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');
  const manifesto = INSTITUTIONAL_CHARTER.globalManifesto;
  const visionPillars = manifesto.globalVisionPillars[language];
  const ethicsItems = manifesto.ethicalCommitments[language];
  const preambleParagraphs = manifesto.preamble[language];
  const closingOath = manifesto.closingOath[language];

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('presentation.regionAria')}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-[#F7F4E8] text-[#061A40] dark:bg-[#04122d] dark:text-[#F7F4E8] focus:outline-none select-none"
    >
      {/* Subtle Imperial Ambient Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-60 dark:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(217,154,36,0.12), transparent 44%), radial-gradient(circle at 86% 88%, rgba(6,72,154,0.16), transparent 48%)',
        }}
      />

      {/* TOP KEYNOTE BAR */}
      <header className="relative z-20 shrink-0 border-b border-[#061A40]/12 dark:border-[#D99A24]/28 bg-[#F7F4E8]/92 dark:bg-[#04122d]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Compact Brand Identity */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <BrandLogo variant="icon" size="md" />
            <div className="hidden sm:block leading-tight">
              <p className="font-display text-sm font-semibold tracking-[0.06em] text-[#061A40] dark:text-[#F7F4E8] whitespace-nowrap">
                {BRAND.fullName}
              </p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A] whitespace-nowrap">
                {t('presentation.deckLabel')}
              </p>
            </div>
          </div>

          {/* Center: Chapter Quick-Jump Tabs */}
          <nav
            aria-label={t('presentation.chaptersAria')}
            className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#061A40] border border-[#061A40]/12 dark:border-[#D99A24]/25"
          >
            {(
              [
                { id: 'cover', label: t('presentation.chapterCover') },
                { id: 'divisions', label: t('presentation.chapterDivisions') },
                { id: 'manifesto', label: t('presentation.chapterManifesto') },
              ] as { id: PresentationChapter; label: string }[]
            ).map((chapter) => {
              const active = currentSlide.chapter === chapter.id && !showOverview;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goToChapter(chapter.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#06489A] text-[#F7F4E8]'
                      : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                  }`}
                >
                  {chapter.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Presentation Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span
              aria-live="polite"
              className="font-mono-tabular text-xs font-semibold tracking-wider text-[#8A5510] dark:text-[#FFD86A] px-2 whitespace-nowrap"
            >
              {formattedIndex} / {formattedTotal}
            </span>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-pressed={isAutoPlaying}
              aria-label={
                isAutoPlaying ? t('presentation.autoplayPause') : t('presentation.autoplayStart')
              }
              title={
                isAutoPlaying ? t('presentation.autoplayPause') : t('presentation.autoplayStart')
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[36px] rounded-lg border text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                isAutoPlaying
                  ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/70'
                  : 'border-[#061A40]/15 dark:border-[#C9CCD0]/22 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24]'
              }`}
            >
              {isAutoPlaying ? (
                <Pause className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">
                {isAutoPlaying ? t('presentation.pauseShort') : t('presentation.autoplayShort')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowOverview((prev) => !prev)}
              aria-pressed={showOverview}
              aria-label={
                showOverview ? t('presentation.overviewClose') : t('presentation.overviewOpen')
              }
              title={showOverview ? t('presentation.overviewClose') : t('presentation.overviewOpen')}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-corporate shrink-0 cursor-pointer ${
                showOverview
                  ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/70'
                  : 'border-[#061A40]/15 dark:border-[#C9CCD0]/22 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen
                  ? t('presentation.fullscreenExit')
                  : t('presentation.fullscreenEnter')
              }
              title={
                isFullscreen
                  ? t('presentation.fullscreenExit')
                  : t('presentation.fullscreenEnter')
              }
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/22 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              aria-label={t('hero.controls.language')}
              className="inline-flex items-center gap-1 px-2.5 h-9 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/22 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
              <span>{language === 'es' ? 'ES' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label={t('presentation.close')}
              title={t('presentation.close')}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-[#061A40] hover:bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/55 text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              <span className="hidden sm:inline">{t('presentation.closeShort')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN SLIDE STAGE OR OVERVIEW GRID */}
      <div
        ref={stageScrollRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex-1 overflow-y-auto select-text"
      >
        {showOverview ? (
          /* SLIDE OVERVIEW INDEX GRID */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#061A40]/12 dark:border-[#D99A24]/25">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                  {t('presentation.overviewKicker')}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8] mt-1">
                  {t('presentation.overviewTitle')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/45 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <span>{t('presentation.overviewClose')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                const chapterLabel =
                  slide.chapter === 'cover'
                    ? t('presentation.chapterCover')
                    : slide.chapter === 'divisions'
                      ? `${t('presentation.divisionLabel')} ${String(slide.divisionNumber || 1).padStart(2, '0')}`
                      : t('presentation.chapterManifesto');

                const thumbSrc =
                  slide.division
                    ? BRAND.media[slide.division.imageKey]
                    : slide.id === 'cover'
                      ? BRAND.media.heroArchitecture
                      : null;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`group text-left rounded-xl overflow-hidden border transition-corporate flex flex-col cursor-pointer ${
                      isCurrent
                        ? 'border-[#D99A24] ring-1 ring-[#D99A24] bg-[#FFFFFF] dark:bg-[#0A2352]'
                        : 'border-[#061A40]/15 dark:border-[#C9CCD0]/18 bg-[#FFFFFF]/85 dark:bg-[#061A40]/85 hover:border-[#D99A24]/70'
                    }`}
                  >
                    <div className="relative h-24 w-full bg-[#061A40] overflow-hidden">
                      {thumbSrc && !failedImages[slide.id] ? (
                        <img
                          src={thumbSrc}
                          alt={language === 'es' ? slide.titleEs : slide.titleEn}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/60 to-[#04122d] flex items-center justify-center px-3">
                          <Compass className="w-6 h-6 text-[#FFD86A]/85" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#04122d]/85 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute top-2 left-2.5 font-mono-tabular text-[11px] font-semibold text-[#FFD86A]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                          {chapterLabel}
                        </p>
                        <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug line-clamp-2">
                          {language === 'es' ? slide.titleEs : slide.titleEn}
                        </p>
                      </div>
                      <p className="text-[11px] text-[#536480] dark:text-[#C9CCD0] line-clamp-1 pt-1">
                        {language === 'es' ? slide.subtitleEs : slide.subtitleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* ACTIVE SLIDE CANVAS */
          <div className="min-h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex items-center">
            {/* SLIDE 01: COVER */}
            {currentSlide.id === 'cover' && (
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-2xl p-6 sm:p-8 lg:p-10 surface-card-gold">
                  <div className="space-y-6">
                    <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                      {t('presentation.coverKicker')}
                    </p>

                    <BrandLogo variant="full" size="lg" showCorporation />

                    <div className="h-px w-full max-w-md gold-hairline" aria-hidden="true" />

                    <h1
                      className="font-display font-semibold tracking-tight text-[#061A40] dark:text-[#F7F4E8] leading-[1.12]"
                      style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3.1rem)' }}
                    >
                      {BRAND.corporateMotto[language]}
                    </h1>

                    <p className="text-sm font-medium tracking-[0.06em] text-[#8A5510] dark:text-[#FFD86A]">
                      {BRAND.purposeTagline[language]}
                    </p>

                    <p className="text-base leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE] max-w-2xl">
                      {INSTITUTIONAL_CHARTER.presentation[language][0]}
                    </p>
                  </div>

                  <div className="space-y-5 pt-2">
                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#061A40]/12 dark:border-[#D99A24]/25">
                      <div>
                        <p className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#06489A] dark:text-[#FFD86A]">
                          06
                        </p>
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                          {t('presentation.metricDivisions')}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#06489A] dark:text-[#FFD86A]">
                          03
                        </p>
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                          {t('presentation.metricVision')}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#06489A] dark:text-[#FFD86A]">
                          05
                        </p>
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                          {t('presentation.metricEthics')}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => goToChapter('divisions')}
                        className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/65 transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t('presentation.exploreDivisions')}</span>
                        <ArrowRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => goToChapter('manifesto')}
                        className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/45 text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ShieldCheck
                          className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A]"
                          aria-hidden="true"
                        />
                        <span>{t('presentation.exploreManifesto')}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <figure className="lg:col-span-5 relative min-h-[300px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#D99A24]/50 bg-[#041330] shadow-2xl">
                  {!failedImages['cover'] ? (
                    <img
                      src={BRAND.media.heroArchitecture}
                      alt={BRAND.institutionalName}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, cover: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/40 to-[#041330]">
                      <span className="font-display text-2xl text-[#FFD86A]">{BRAND.fullName}</span>
                      <span className="text-xs tracking-[0.2em] text-[#C9CCD0] mt-2">
                        {BRAND.corporation}
                      </span>
                    </div>
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#04122d]/92 via-[#04122d]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-1.5">
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#FFD86A]">
                      {BRAND.officialDomain}
                    </p>
                    <p className="font-display text-lg sm:text-xl font-semibold text-[#F7F4E8]">
                      {BRAND.slogan[language]}
                    </p>
                    <p className="text-xs text-[#C9CCD0] leading-relaxed">
                      {INSTITUTIONAL_CHARTER.visionAspiration[language]}
                    </p>
                  </figcaption>
                </figure>
              </div>
            )}

            {/* SLIDES 02–07: CORPORATE DIVISIONS */}
            {currentSlide.division && (
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                {/* Left Visual Frame */}
                <figure className="lg:col-span-5 relative min-h-[280px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#D99A24]/50 bg-[#041330] shadow-2xl">
                  {!failedImages[currentSlide.id] ? (
                    <img
                      src={BRAND.media[currentSlide.division.imageKey]}
                      alt={
                        language === 'es'
                          ? currentSlide.division.nameEs
                          : currentSlide.division.nameEn
                      }
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330]">
                      <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#FFD86A]">
                        {currentSlide.division.code}
                      </span>
                      <span className="font-display text-2xl text-[#F7F4E8] mt-2">
                        {language === 'es'
                          ? currentSlide.division.nameEs
                          : currentSlide.division.nameEn}
                      </span>
                    </div>
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#04122d]/94 via-[#04122d]/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute bottom-0 inset-x-0 p-6 sm:p-7 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular tracking-[0.16em] uppercase text-[#FFD86A]">
                      <span>
                        {t('presentation.divisionLabel')}{' '}
                        {String(currentSlide.divisionNumber || 1).padStart(2, '0')} / 06
                      </span>
                      <span>{currentSlide.division.code}</span>
                    </div>
                    <p className="font-display text-lg sm:text-xl italic text-[#F7F4E8] leading-snug">
                      «{language === 'es' ? currentSlide.division.mottoEs : currentSlide.division.mottoEn}»
                    </p>
                  </figcaption>
                </figure>

                {/* Right Executive Brief */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:p-10 surface-card-gold">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#061A40]/12 dark:border-[#D99A24]/25">
                      <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                        {t('presentation.divisionLabel')} {currentSlide.division.index} ·{' '}
                        {currentSlide.division.code}
                      </p>
                      <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                        {language === 'es'
                          ? currentSlide.division.subtitleEs
                          : currentSlide.division.subtitleEn}
                      </p>
                    </div>

                    <h2
                      className="font-display font-semibold tracking-tight text-[#061A40] dark:text-[#F7F4E8] leading-[1.14]"
                      style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
                    >
                      {language === 'es'
                        ? currentSlide.division.nameEs
                        : currentSlide.division.nameEn}
                    </h2>

                    <p className="text-base leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                      {language === 'es'
                        ? currentSlide.division.summaryEs
                        : currentSlide.division.summaryEn}
                    </p>

                    {(language === 'es'
                      ? currentSlide.division.paragraphsEs[1]
                      : currentSlide.division.paragraphsEn[1]) && (
                      <p className="text-sm leading-relaxed text-[#536480] dark:text-[#C9CCD0]">
                        {language === 'es'
                          ? currentSlide.division.paragraphsEs[1]
                          : currentSlide.division.paragraphsEn[1]}
                      </p>
                    )}

                    {/* Strategic Areas or Institutional Programs */}
                    <div className="pt-2 space-y-3">
                      <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                        {language === 'es'
                          ? currentSlide.division.scopeHeadingEs
                          : currentSlide.division.scopeHeadingEn}
                      </p>

                      {currentSlide.division.programs && currentSlide.division.programs.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {currentSlide.division.programs.map((program, pIdx) => (
                            <div
                              key={program.nameEn}
                              className="rounded-xl p-3.5 bg-[#EFECE0]/75 dark:bg-[#061A40]/85 border border-[#061A40]/12 dark:border-[#D99A24]/25 space-y-1"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                                  {String(pIdx + 1).padStart(2, '0')}
                                </span>
                                <span className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                                  {language === 'es' ? program.nameEs : program.nameEn}
                                </span>
                              </div>
                              {(program.detailEs || program.detailEn) && (
                                <p className="text-xs text-[#536480] dark:text-[#C9CCD0] leading-relaxed">
                                  {language === 'es' ? program.detailEs : program.detailEn}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {(language === 'es'
                            ? currentSlide.division.scopeEs
                            : currentSlide.division.scopeEn
                          ).map((item, sIdx) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 bg-[#EFECE0]/70 dark:bg-[#061A40]/80 border border-[#061A40]/10 dark:border-[#D99A24]/22 text-sm text-[#061A40] dark:text-[#F7F4E8]"
                            >
                              <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A] pt-0.5 shrink-0">
                                {String(sIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {(currentSlide.division.noteEs || currentSlide.division.noteEn) && (
                      <div className="flex items-start gap-2.5 rounded-lg p-3.5 bg-[#06489A]/8 dark:bg-[#06489A]/25 border border-[#06489A]/20 dark:border-[#21A8F6]/30 text-xs text-[#2B3D5E] dark:text-[#E2E6EE]">
                        <ShieldCheck
                          className="w-4 h-4 text-[#06489A] dark:text-[#FFD86A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          {language === 'es'
                            ? currentSlide.division.noteEs
                            : currentSlide.division.noteEn}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Division Footer Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#061A40]/12 dark:border-[#D99A24]/25">
                    <button
                      type="button"
                      onClick={() =>
                        handleJumpToSection('divisiones', currentSlide.division?.id)
                      }
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline cursor-pointer"
                    >
                      <span>{t('presentation.openDivisionOnPage')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/55 transition-corporate whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {currentSlide.divisionNumber === CORPORATE_DIVISIONS.length
                          ? t('presentation.proceedToManifesto')
                          : t('presentation.nextDivision')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 08: MANIFESTO — GLOBAL VISION */}
            {currentSlide.id === 'manifesto-vision' && (
              <div className="w-full rounded-2xl p-6 sm:p-8 lg:p-12 surface-card-gold space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-[#061A40]/12 dark:border-[#D99A24]/28">
                  <div className="lg:col-span-7 space-y-3">
                    <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                      {t('about.manifestoKicker')}
                    </p>
                    <h2
                      className="font-display font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-[1.15]"
                      style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
                    >
                      {t('about.manifestoVisionHeading')}
                    </h2>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm sm:text-base leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                      {preambleParagraphs[0]}
                    </p>
                  </div>
                </div>

                <p className="font-display text-lg sm:text-xl text-[#061A40] dark:text-[#F7F4E8] leading-relaxed max-w-4xl">
                  {preambleParagraphs[1]}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {visionPillars.map((pillar) => (
                    <article
                      key={pillar.index}
                      className="rounded-xl p-6 bg-[#EFECE0]/75 dark:bg-[#061A40]/88 border border-[#061A40]/12 dark:border-[#D99A24]/28 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#061A40]/10 dark:border-[#D99A24]/20">
                          <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                            {pillar.index}
                          </span>
                          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#536480] dark:text-[#C9CCD0]">
                            {pillar.horizon}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                          {pillar.detail}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 09: MANIFESTO — UNIVERSAL ETHICAL COMMITMENT CHARTER */}
            {currentSlide.id === 'manifesto-ethics' && (
              <div className="w-full rounded-2xl p-6 sm:p-8 lg:p-10 surface-card-gold space-y-7">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#061A40]/12 dark:border-[#D99A24]/28">
                  <div className="space-y-2 max-w-3xl">
                    <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                      {t('presentation.ethicsKicker')}
                    </p>
                    <h2
                      className="font-display font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-[1.15]"
                      style={{ fontSize: 'clamp(1.7rem, 2.9vw, 2.55rem)' }}
                    >
                      {t('about.manifestoEthicsHeading')}
                    </h2>
                  </div>
                  <p className="text-xs font-mono-tabular tracking-wider uppercase text-[#536480] dark:text-[#C9CCD0] shrink-0">
                    {ethicsItems.length}{' '}
                    {language === 'es' ? 'cláusulas éticas oficiales' : 'official ethical clauses'}
                  </p>
                </div>

                {/* Interactive Ethical Charter Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ethicsItems.map((item, idx) => {
                    const isFocused = activeEthicsIndex === idx;
                    return (
                      <button
                        key={item.index}
                        type="button"
                        onClick={() => setActiveEthicsIndex(idx)}
                        aria-pressed={isFocused}
                        className={`text-left rounded-xl p-5 border transition-corporate flex flex-col justify-between gap-3 cursor-pointer ${
                          isFocused
                            ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24] shadow-lg'
                            : 'bg-[#EFECE0]/75 dark:bg-[#061A40]/88 text-[#061A40] dark:text-[#F7F4E8] border-[#061A40]/12 dark:border-[#D99A24]/25 hover:border-[#D99A24]'
                        } ${idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-tabular text-xs font-semibold ${
                                isFocused
                                  ? 'text-[#FFD86A]'
                                  : 'text-[#8A5510] dark:text-[#FFD86A]'
                              }`}
                            >
                              {item.index} · {item.clause}
                            </span>
                            <ShieldCheck
                              className={`w-4 h-4 shrink-0 ${
                                isFocused
                                  ? 'text-[#FFD86A]'
                                  : 'text-[#06489A] dark:text-[#FFD86A]/75'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <h3
                            className={`font-display text-lg font-semibold leading-snug ${
                              isFocused ? 'text-[#F7F4E8]' : 'text-[#061A40] dark:text-[#F7F4E8]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isFocused
                                ? 'text-[#E2E6EE]'
                                : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                            }`}
                          >
                            {item.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SLIDE 10: CLOSING OATH & RATIFICATION */}
            {currentSlide.id === 'manifesto-oath' && (
              <div className="w-full max-w-4xl mx-auto rounded-2xl p-8 sm:p-10 lg:p-14 surface-card-gold text-center space-y-8">
                <div className="flex flex-col items-center gap-4">
                  <BrandLogo variant="icon" size="lg" />
                  <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                    {t('presentation.oathKicker')}
                  </p>
                </div>

                <div className="h-px w-36 mx-auto gold-hairline" aria-hidden="true" />

                <blockquote
                  className="font-display font-medium italic text-[#061A40] dark:text-[#F7F4E8] leading-[1.35]"
                  style={{ fontSize: 'clamp(1.35rem, 2.6vw, 2.2rem)' }}
                >
                  {closingOath}
                </blockquote>

                <p className="text-sm sm:text-base leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0] max-w-2xl mx-auto">
                  {INSTITUTIONAL_CHARTER.visionAspiration[language]}
                </p>

                <div className="pt-2 space-y-1">
                  <p className="font-display text-base font-semibold tracking-[0.08em] text-[#061A40] dark:text-[#F7F4E8]">
                    {BRAND.fullName}
                  </p>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                    {BRAND.corporation} · {BRAND.officialDomain}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => goToIndex(0)}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/45 text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t('presentation.restart')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJumpToSection('contacto')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/65 transition-corporate whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                    <span>{t('presentation.goToContact')}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM PROGRESS RAIL & SLIDE CONTROLS */}
      <footer className="relative z-20 shrink-0 border-t border-[#061A40]/12 dark:border-[#D99A24]/28 bg-[#F7F4E8]/94 dark:bg-[#04122d]/94 backdrop-blur-md">
        {/* Compositor-only progress hairline */}
        <div
          className="h-[2px] w-full bg-[#061A40]/10 dark:bg-[#F7F4E8]/10 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full w-full bg-[#D99A24] dark:bg-[#FFD86A] origin-left transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Prev / Next + Current Slide Title */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t('presentation.previous')}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#061A40]/18 dark:border-[#C9CCD0]/25 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t('presentation.next')}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] border border-[#D99A24]/60 transition-corporate shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-[#FFD86A]" aria-hidden="true" />
            </button>

            <div className="hidden sm:block min-w-0 pl-1">
              <p className="text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] truncate">
                {language === 'es' ? currentSlide.titleEs : currentSlide.titleEn}
              </p>
              <p className="text-[11px] text-[#536480] dark:text-[#C9CCD0] truncate">
                {language === 'es' ? currentSlide.subtitleEs : currentSlide.subtitleEn}
              </p>
            </div>
          </div>

          {/* Interactive 10-Step Slide Dots / Chapters */}
          <div
            role="tablist"
            aria-label={t('presentation.slidesAria')}
            className="flex items-center gap-1.5"
          >
            {slides.map((slide, idx) => {
              const active = idx === activeIndex && !showOverview;
              const addDivider = idx === 1 || idx === 7;
              return (
                <div key={slide.id} className="flex items-center gap-1.5">
                  {addDivider && (
                    <span
                      className="hidden sm:inline-block w-px h-3.5 bg-[#061A40]/20 dark:bg-[#D99A24]/35 mx-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${String(idx + 1).padStart(2, '0')} — ${
                      language === 'es' ? slide.titleEs : slide.titleEn
                    }`}
                    title={`${String(idx + 1).padStart(2, '0')} · ${
                      language === 'es' ? slide.titleEs : slide.titleEn
                    }`}
                    onClick={() => goToIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active
                        ? 'w-7 bg-[#06489A] dark:bg-[#FFD86A]'
                        : 'w-2.5 bg-[#061A40]/22 dark:bg-[#C9CCD0]/30 hover:bg-[#D99A24]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Desktop Keyboard Shortcut Hint */}
          <p className="hidden lg:block text-[11px] font-mono-tabular text-[#536480] dark:text-[#C9CCD0] whitespace-nowrap shrink-0">
            {t('presentation.keyboardHint')}
          </p>
        </div>
      </footer>
    </div>
  );
}
