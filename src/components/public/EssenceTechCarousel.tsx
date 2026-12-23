import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { dispatchOpenPresentation } from './CorporatePresentationModal';

type EssenceCategory = 'all' | 'devices' | 'ai-wellness' | 'platforms';

interface EssenceSlide {
  id: string;
  index: string;
  category: Exclude<EssenceCategory, 'all'>;
  categoryEs: string;
  categoryEn: string;
  imageKey: keyof typeof BRAND.media;
  titleEs: string;
  titleEn: string;
  taglineEs: string;
  taglineEn: string;
  descriptionEs: string;
  descriptionEn: string;
  highlightsEs: string[];
  highlightsEn: string[];
  actionType: 'open3d' | 'openDeck' | 'contact';
}

const ESSENCE_SLIDES: EssenceSlide[] = [
  {
    id: 'essence-app',
    index: '01',
    category: 'devices',
    categoryEs: 'Bienestar Digital · Aplicación Móvil',
    categoryEn: 'Digital Wellness · Mobile Companion',
    imageKey: 'essencetechApp',
    titleEs: 'Essence App',
    titleEn: 'Essence App',
    taglineEs: 'Acompañamiento cotidiano con serenidad, privacidad y propósito.',
    taglineEn: 'Daily accompaniment shaped with serenity, privacy, and purpose.',
    descriptionEs:
      'Interfaz móvil concebida para guiar hábitos conscientes, respiración rítmica, rutinas de autocuidado y metas personales en un entorno bilingüe libre de ruido visual.',
    descriptionEn:
      'A mobile companion designed to guide mindful habits, rhythmic breathing, self-care routines, and personal goals inside a calm, distraction-free bilingual interface.',
    highlightsEs: [
      'Diseño sereno centrado en el usuario',
      'Control y privacidad de datos desde el origen',
      'Arquitectura bilingüe accesible ES / EN',
    ],
    highlightsEn: [
      'Calm, human-centered user experience',
      'Privacy and data stewardship by design',
      'Accessible bilingual ES / EN architecture',
    ],
    actionType: 'openDeck',
  },
  {
    id: 'essence-band',
    index: '02',
    category: 'devices',
    categoryEs: 'Hardware Inteligente · Wearable',
    categoryEn: 'Smart Hardware · Wearable',
    imageKey: 'essencetechBand',
    titleEs: 'Essence Band',
    titleEn: 'Essence Band',
    taglineEs: 'Titanio azul noche y precisión silenciosa en la muñeca.',
    taglineEn: 'Midnight-navy titanium and quiet precision on the wrist.',
    descriptionEs:
      'Concepto de dispositivo portátil de alta gama orientado al seguimiento armónico del descanso, la calma diaria y el ritmo personal sin interrupciones invasivas.',
    descriptionEn:
      'A luxury wearable concept engineered to support balanced rest, daily calm, and personal rhythm without intrusive notifications or visual clutter.',
    highlightsEs: [
      'Acabado en titanio mate y bisel en oro cepillado',
      'Sincronización prevista con Essence App',
      'Estética minimalista inspirada en la relojería',
    ],
    highlightsEn: [
      'Matte titanium shell with brushed gold bevel',
      'Seamless synergy envisioned with Essence App',
      'Minimalist horology-inspired aesthetic',
    ],
    actionType: 'contact',
  },
  {
    id: 'wellness-ai',
    index: '03',
    category: 'ai-wellness',
    categoryEs: 'Inteligencia Artificial · Ética Humana',
    categoryEn: 'Artificial Intelligence · Human Ethics',
    imageKey: 'essencetechWellnessAi',
    titleEs: 'Inteligencia para el Bienestar',
    titleEn: 'Human-Centered Wellness AI',
    taglineEs: 'Orientación clara que acompaña sin sustituir el criterio humano.',
    taglineEn: 'Clear guidance that accompanies without replacing human judgment.',
    descriptionEs:
      'Modelos conversacionales responsables orientados al bienestar holístico, la educación de hábitos y la serenidad emocional bajo estrictos principios de transparencia.',
    descriptionEn:
      'Responsible conversational systems focused on holistic well-being, healthy habit education, and emotional poise under strict transparency principles.',
    highlightsEs: [
      'Alineada con la Carta Ética Corporativa',
      'Sin sustitución de profesionales clínicos',
      'Respuestas claras en español e inglés',
    ],
    highlightsEn: [
      'Aligned with the Corporate Ethical Charter',
      'Never replaces qualified clinical care',
      'Clear guidance in Spanish and English',
    ],
    actionType: 'openDeck',
  },
  {
    id: 'spatial-architecture',
    index: '04',
    category: 'platforms',
    categoryEs: 'Arquitectura Visual · Escena WebGL',
    categoryEn: 'Visual Architecture · WebGL Scene',
    imageKey: 'essencetechSpatialLab',
    titleEs: 'Arquitectura Visual 5D',
    titleEn: '5D Visual Architecture',
    taglineEs: 'Identidad corporativa traducida en geometría, luz y profundidad.',
    taglineEn: 'Corporate identity translated into geometry, light, and depth.',
    descriptionEs:
      'Entorno espacial interactivo que da vida al emblema oficial de JOURNEY ELLOHIWM® mediante iluminación física, rotación armónica y capas simbólicas inspeccionables.',
    descriptionEn:
      'An interactive spatial environment bringing the official JOURNEY ELLOHIWM® emblem to life through physical lighting, harmonic motion, and inspectable layers.',
    highlightsEs: [
      'Inspección interactiva de 8 capas simbólicas',
      'Controles de velocidad, dirección y profundidad',
      'Compatible con movimiento reducido del sistema',
    ],
    highlightsEn: [
      'Interactive inspection of 8 symbolic layers',
      'Speed, spin direction, and depth controls',
      'System reduced-motion preference aware',
    ],
    actionType: 'open3d',
  },
  {
    id: 'acoustic-sanctuary',
    index: '05',
    category: 'ai-wellness',
    categoryEs: 'Acústica Generativa · Bienestar Sonoro',
    categoryEn: 'Generative Acoustics · Sound Wellness',
    imageKey: 'essencetechAcousticSanctuary',
    titleEs: 'Santuario Sonoro Armónico',
    titleEn: 'Harmonic Sound Sanctuary',
    taglineEs: 'Síntesis en tiempo real de cuencos, melodías y paisajes naturales.',
    taglineEn: 'Real-time synthesis of bowls, melodies, and natural landscapes.',
    descriptionEs:
      'Motor acústico procedural integrado en el portal corporativo con canales armónicos, resonancia de cuencos tibetanos y capas naturales mezclables de olas, río y lluvia.',
    descriptionEn:
      'A procedural acoustic engine built into the corporate web portal featuring harmonic melodies, Tibetan bowl resonance, and blendable ocean, river, and rain layers.',
    highlightsEs: [
      '10 canales de bienestar sin descargas pesadas',
      'Mezcla independiente de sonido natural',
      'Temporizador integrado de sesiones de calma',
    ],
    highlightsEn: [
      '10 wellness channels synthesized in real time',
      'Independent nature layer blending',
      'Built-in calm session timer',
    ],
    actionType: 'contact',
  },
  {
    id: 'corporate-platform',
    index: '06',
    category: 'platforms',
    categoryEs: 'Infraestructura Digital · Gobernanza',
    categoryEn: 'Digital Infrastructure · Governance',
    imageKey: 'essencetechCorporatePlatform',
    titleEs: 'Plataformas y Paneles Modulares',
    titleEn: 'Modular Platforms & Panels',
    taglineEs: 'Una arquitectura web unificada para seis divisiones globales.',
    taglineEn: 'One unified web architecture serving six global divisions.',
    descriptionEs:
      'Sistema administrativo y portal público conectados en tiempo real con control de acceso por roles, bóveda documental corporativa y estándares de accesibilidad universal.',
    descriptionEn:
      'Public web portal and administrative platform connected in real time with role-based access control, corporate document vaulting, and universal accessibility.',
    highlightsEs: [
      'Seguridad basada en roles y reglas estrictas',
      'Interfaz adaptativa para móvil y escritorio',
      'Estándares de contraste WCAG 2.2 AA / AAA',
    ],
    highlightsEn: [
      'Role-based security and strict access rules',
      'Responsive experience across mobile and desktop',
      'WCAG 2.2 AA / AAA contrast standards',
    ],
    actionType: 'contact',
  },
];

const AUTOPLAY_MS = 6800;

interface EssenceTechCarouselProps {
  onOpen3D: () => void;
}

export function EssenceTechCarousel({ onOpen3D }: EssenceTechCarouselProps) {
  const { language, t } = useApp();
  const [category, setCategory] = useState<EssenceCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const visibleSlides = useMemo(() => {
    if (category === 'all') return ESSENCE_SLIDES;
    return ESSENCE_SLIDES.filter((slide) => slide.category === category);
  }, [category]);

  const safeIndex = activeIndex < visibleSlides.length ? activeIndex : 0;
  const activeSlide = visibleSlides[safeIndex] || ESSENCE_SLIDES[0];

  const handleCategoryChange = (nextCategory: EssenceCategory) => {
    setCategory(nextCategory);
    setActiveIndex(0);
  };

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % visibleSlides.length);
  }, [visibleSlides.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + visibleSlides.length) % visibleSlides.length);
  }, [visibleSlides.length]);

  // Auto-advance timer (pauses on hover, manual pause, or lightbox view)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || lightboxOpen || visibleSlides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleSlides.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, lightboxOpen, visibleSlides.length]);

  // Close lightbox on Escape + lock body scroll while expanded
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        goNext();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dy) < 55) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePrimaryAction = () => {
    if (activeSlide.actionType === 'open3d') {
      onOpen3D();
    } else if (activeSlide.actionType === 'openDeck') {
      dispatchOpenPresentation('division-essencetech');
    } else {
      const target = document.getElementById('contacto');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const actionLabel =
    activeSlide.actionType === 'open3d'
      ? t('essencetech.carousel.open3d')
      : activeSlide.actionType === 'openDeck'
        ? t('essencetech.carousel.openDeck')
        : t('essencetech.carousel.contactCta');

  const formattedPosition = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    visibleSlides.length
  ).padStart(2, '0')}`;

  return (
    <div
      className="rounded-2xl p-5 sm:p-7 lg:p-8 surface-card-gold space-y-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleStageKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label={t('essencetech.carousel.title')}
    >
      {/* Header + Category Segmented Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#061A40]/12 dark:border-[#D99A24]/25">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
            {t('essencetech.carousel.kicker')}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
            {t('essencetech.carousel.title')}
          </h3>
          <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
            {t('essencetech.carousel.subtitle')}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('essencetech.carousel.title')}
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#D99A24]/28 self-start lg:self-auto"
        >
          {(
            [
              { id: 'all', label: t('essencetech.carousel.filterAll') },
              { id: 'devices', label: t('essencetech.carousel.filterDevices') },
              { id: 'ai-wellness', label: t('essencetech.carousel.filterAiWellness') },
              { id: 'platforms', label: t('essencetech.carousel.filterPlatforms') },
            ] as { id: EssenceCategory; label: string }[]
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Asymmetric Split Stage: 16:9 Crossfading Media Frame + Executive Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: High-End Crossfading Photographic Stage */}
        <div
          className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[410px] rounded-xl overflow-hidden border border-[#D99A24]/40 bg-[#04122d] group"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleSlides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            const imgSrc = BRAND.media[slide.imageKey];
            const imgAlt = `${language === 'es' ? slide.titleEs : slide.titleEn} — ELLOHIWM EssenceTech`;

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {!failedImages[slide.id] ? (
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-transform duration-[6500ms] ease-out motion-reduce:transition-none ${
                      isActive ? 'scale-[1.035]' : 'scale-100'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#04122d]">
                    <Compass className="w-9 h-9 text-[#FFD86A]/80 mb-3" aria-hidden="true" />
                    <span className="font-display text-xl text-[#F7F4E8]">
                      {language === 'es' ? slide.titleEs : slide.titleEn}
                    </span>
                    <span className="text-xs text-[#C9CCD0] mt-1">ELLOHIWM EssenceTech</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Measured Contrast Scrim */}
          <div
            className="absolute inset-0 z-20 bg-gradient-to-t from-[#04122d]/88 via-[#04122d]/22 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Top-Right Fullscreen Expand Affordance */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={t('essencetech.carousel.expand')}
            title={t('essencetech.carousel.expand')}
            className="absolute top-3.5 right-3.5 z-30 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#04122d]/72 hover:bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/50 backdrop-blur-sm transition-corporate cursor-pointer"
          >
            <Expand className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
          </button>

          {/* Bottom Caption & Progress Line */}
          <div className="absolute bottom-0 inset-x-0 z-30 p-5 sm:p-6 flex items-end justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <p className="font-mono-tabular text-[11px] font-medium tracking-[0.16em] uppercase text-[#FFD86A]">
                {activeSlide.index} ·{' '}
                {language === 'es' ? activeSlide.categoryEs : activeSlide.categoryEn}
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-[#F7F4E8] leading-snug">
                {language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
              </p>
            </div>

            <span className="font-mono-tabular text-xs font-semibold text-[#FFD86A] shrink-0">
              {formattedPosition}
            </span>
          </div>

          {/* Compositor-only slide progress indicator */}
          <div
            className="absolute bottom-0 inset-x-0 z-30 h-[2px] bg-[#F7F4E8]/15 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full w-full bg-[#FFD86A] origin-left transition-transform duration-500 ease-out"
              style={{
                transform: `scaleX(${(safeIndex + 1) / Math.max(visibleSlides.length, 1)})`,
              }}
            />
          </div>
        </div>

        {/* Right: Executive Editorial Brief + Carousel Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 text-xs">
              <span className="font-mono-tabular font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                {formattedPosition}
              </span>
              <span className="text-[#536480] dark:text-[#C9CCD0] truncate">
                {language === 'es' ? activeSlide.categoryEs : activeSlide.categoryEn}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-2xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                {language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
              </h4>
              <p className="text-sm font-medium italic text-[#8A5510] dark:text-[#FFD86A]">
                {language === 'es' ? activeSlide.taglineEs : activeSlide.taglineEn}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
              {language === 'es' ? activeSlide.descriptionEs : activeSlide.descriptionEn}
            </p>

            <div className="pt-1 space-y-2.5">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#536480] dark:text-[#C9CCD0]">
                {t('essencetech.carousel.highlightsHeading')}
              </p>
              <ul className="space-y-2">
                {(language === 'es'
                  ? activeSlide.highlightsEs
                  : activeSlide.highlightsEn
                ).map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#061A40] dark:text-[#F7F4E8]"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary Action + Navigation Bar */}
          <div className="space-y-4 pt-4 border-t border-[#061A40]/12 dark:border-[#D99A24]/25">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap cursor-pointer"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
            </button>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t('essencetech.carousel.previous')}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#061A40]/18 dark:border-[#C9CCD0]/25 bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t('essencetech.carousel.next')}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#061A40]/18 dark:border-[#C9CCD0]/25 bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-pressed={isAutoPlaying}
                aria-label={
                  isAutoPlaying
                    ? t('essencetech.carousel.autoplayPause')
                    : t('essencetech.carousel.autoplayStart')
                }
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border text-xs font-medium transition-corporate whitespace-nowrap cursor-pointer ${
                  isAutoPlaying
                    ? 'bg-[#061A40] text-[#F7F4E8] border-[#D99A24]/60'
                    : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border-[#061A40]/18 dark:border-[#C9CCD0]/25 hover:border-[#D99A24]'
                }`}
              >
                {isAutoPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {isAutoPlaying
                    ? t('essencetech.carousel.pauseShort')
                    : t('essencetech.carousel.autoShort')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Thumbnail Filmstrip Selector */}
      <div
        role="tablist"
        aria-label={t('essencetech.carousel.title')}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2"
      >
        {visibleSlides.map((slide, idx) => {
          const isCurrent = idx === safeIndex;
          const imgSrc = BRAND.media[slide.imageKey];
          const title = language === 'es' ? slide.titleEs : slide.titleEn;

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveIndex(idx)}
              className={`group text-left rounded-lg overflow-hidden border transition-corporate flex flex-col cursor-pointer ${
                isCurrent
                  ? 'border-[#D99A24] ring-1 ring-[#D99A24] bg-[#FCFBF6] dark:bg-[#0A2352]'
                  : 'border-[#061A40]/14 dark:border-[#C9CCD0]/18 bg-[#EFECE0]/60 dark:bg-[#041330]/80 hover:border-[#D99A24]/70 opacity-80 hover:opacity-100'
              }`}
            >
              <div className="relative aspect-[16/9] w-full bg-[#04122d] overflow-hidden">
                {!failedImages[slide.id] ? (
                  <img
                    src={imgSrc}
                    alt={title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#061A40] to-[#06489A]/50 flex items-center justify-center">
                    <Compass className="w-4 h-4 text-[#FFD86A]/75" aria-hidden="true" />
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#04122d]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-1.5 left-2 font-mono-tabular text-[10px] font-semibold text-[#FFD86A]">
                  {slide.index}
                </span>
              </div>
              <div className="px-2.5 py-2">
                <p className="text-[11px] font-medium text-[#061A40] dark:text-[#F7F4E8] truncate">
                  {title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen High-Resolution Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#04122d]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden border border-[#D99A24]/55 bg-[#061A40] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#04122d]">
              {!failedImages[activeSlide.id] ? (
                <img
                  src={BRAND.media[activeSlide.imageKey]}
                  alt={language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#FFD86A] font-display text-2xl">
                  {language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
                </div>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t('essencetech.carousel.closeLightbox')}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#04122d]/80 hover:bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/60 cursor-pointer"
              >
                <X className="w-5 h-5 text-[#FFD86A]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goPrev}
                aria-label={t('essencetech.carousel.previous')}
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#04122d]/80 hover:bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/50 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label={t('essencetech.carousel.next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#04122d]/80 hover:bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/50 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D99A24]/25">
              <div className="space-y-1">
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#FFD86A]">
                  {formattedPosition} ·{' '}
                  {language === 'es' ? activeSlide.categoryEs : activeSlide.categoryEn}
                </p>
                <h4 className="font-display text-xl font-semibold text-[#F7F4E8]">
                  {language === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
                </h4>
                <p className="text-xs sm:text-sm text-[#C9CCD0]">
                  {language === 'es' ? activeSlide.descriptionEs : activeSlide.descriptionEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
