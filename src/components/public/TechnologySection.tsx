import { useState } from 'react';
import {
  Box,
  Compass,
  Gauge,
  RotateCcw,
  RotateCw,
  Sliders,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import { DEMO_TECHNOLOGY_PROGRAMS } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { Backdrop3DRotationMode } from '../../types';
import { WellnessAssistantWidget } from '../ui/WellnessAssistantWidget';
import { EmblemAnatomyModal } from './EmblemAnatomyModal';
import { EssenceTechCarousel } from './EssenceTechCarousel';

const ROTATION_MODES: { id: Backdrop3DRotationMode; labelKey: string }[] = [
  { id: 'harmonic', labelKey: 'emblem.ctrlModeHarmonic' },
  { id: 'orbit', labelKey: 'emblem.ctrlModeOrbit' },
  { id: 'tilt', labelKey: 'emblem.ctrlModeTilt' },
  { id: 'paused', labelKey: 'emblem.ctrlModePaused' },
];

const SPEED_PRESETS = [0.5, 1, 1.5, 2] as const;

export function TechnologySection() {
  const {
    language,
    brandAssets,
    backdrop3D,
    updateBackdrop3D,
    resetBackdrop3D,
    t,
  } = useApp();
  const [imgFailed, setImgFailed] = useState(false);
  const [emblemModalOpen, setEmblemModalOpen] = useState(false);

  const logoSrc = brandAssets.primaryLogoUrl || BRAND.officialLogoPath;

  return (
    <section
      id="tecnologia"
      aria-labelledby="heading-tecnologia"
      className="py-16 lg:py-24 border-b border-[#061A40]/12 dark:border-[#D99A24]/20 section-veil-alt"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('technology.kicker')}
            </p>
            <h2
              id="heading-tecnologia"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8]"
            >
              {t('technology.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#E2E6EE] leading-relaxed">
              {t('technology.subtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setEmblemModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap cursor-pointer self-start md:self-auto"
          >
            <Box className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
            <span>{t('emblem.openModal3d')}</span>
          </button>
        </div>

        {/* High-End Interactive AI-Generated EssenceTech Creations Carousel */}
        <EssenceTechCarousel onOpen3D={() => setEmblemModalOpen(true)} />

        {/* Asymmetric bento: architectural photography + EssenceTech modular software programs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <figure className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-[#D99A24]/35 bg-[#061A40]">
              {!imgFailed ? (
                <img
                  src={BRAND.media.technologySystems}
                  alt={t('technology.caption')}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-[#FFD86A] font-display">
                  {BRAND.shortName}
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041330]/85 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-xs text-[#C9CCD0]">{t('technology.caption')}</p>
              </figcaption>
            </figure>

            {/* Reference thumbnail linking to full 8-layer modal */}
            <div className="rounded-xl p-5 surface-card-gold flex items-center gap-4">
              <img
                src={logoSrc}
                alt={`${BRAND.fullName} — ${BRAND.corporation}`}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-lg object-contain border border-[#D99A24]/50 bg-[#061A40] shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                  {t('emblem.techCardKicker')}
                </p>
                <h3 className="font-display text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                  {t('emblem.techCardTitle')}
                </h3>
                <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                  {t('emblem.techCardDesc')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            {DEMO_TECHNOLOGY_PROGRAMS.map((program) => {
              const name = language === 'es' ? program.nameEs : program.nameEn;
              const category = language === 'es' ? program.categoryEs : program.categoryEn;
              const description =
                language === 'es' ? program.descriptionEs : program.descriptionEn;
              const capabilities =
                language === 'es' ? program.capabilitiesEs : program.capabilitiesEn;

              return (
                <article
                  key={program.id}
                  className="rounded-xl p-6 surface-card hover:border-[#D99A24]/50 transition-corporate space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                      {program.index}. {name}
                    </h3>
                    <span className="text-xs text-[#536480] dark:text-[#C9CCD0]">{category}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                    {description}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#06489A] dark:text-[#21A8F6]">
                    {capabilities.map((cap, idx) => (
                      <span key={cap} className="inline-flex items-center gap-3">
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="text-[#536480]/40 dark:text-[#C9CCD0]/40"
                          >
                            ·
                          </span>
                        )}
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive AI Holistic Wellness & Health Assistant (ELLOHIWM EssenceTech) */}
        <WellnessAssistantWidget variant="public" />

        {/* Refined Speed, Rotation & 5D Depth Control Console for the Central Backdrop Emblem */}
        <div className="pt-10 border-t border-[#061A40]/12 dark:border-[#D99A24]/25">
          <div className="rounded-2xl p-5 sm:p-6 surface-card-gold space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#061A40]/10 dark:border-[#D99A24]/25">
              <div className="space-y-1 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A5510] dark:text-[#FFD86A]">
                  <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('emblem.ctrlTitle')}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                  {t('emblem.ctrlSubtitle')}
                </p>
              </div>

              <button
                type="button"
                onClick={resetBackdrop3D}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg border border-[#061A40]/18 dark:border-[#D99A24]/35 bg-[#FCFBF6] dark:bg-[#041330] hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                <span>{t('emblem.ctrlReset')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Rotation Mode & Spin Direction */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8]">
                    <Compass className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                    <span>{t('emblem.ctrlMode')}</span>
                  </div>
                  <div
                    role="group"
                    aria-label={t('emblem.ctrlMode')}
                    className="grid grid-cols-2 gap-2"
                  >
                    {ROTATION_MODES.map((mode) => {
                      const active = backdrop3D.rotationMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => updateBackdrop3D({ rotationMode: mode.id })}
                          aria-pressed={active}
                          className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium text-left transition-corporate cursor-pointer border ${
                            active
                              ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/80'
                              : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/20 hover:border-[#D99A24]/60 hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                          }`}
                        >
                          {t(mode.labelKey)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8]">
                    {t('emblem.ctrlDirection')}
                  </span>
                  <div
                    role="group"
                    aria-label={t('emblem.ctrlDirection')}
                    className="grid grid-cols-2 gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => updateBackdrop3D({ rotationDirection: 1 })}
                      aria-pressed={backdrop3D.rotationDirection === 1}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-corporate cursor-pointer border ${
                        backdrop3D.rotationDirection === 1
                          ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/80'
                          : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/20 hover:border-[#D99A24]/60'
                      }`}
                    >
                      <RotateCw className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                      <span>{t('emblem.ctrlClockwise')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBackdrop3D({ rotationDirection: -1 })}
                      aria-pressed={backdrop3D.rotationDirection === -1}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-corporate cursor-pointer border ${
                        backdrop3D.rotationDirection === -1
                          ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/80'
                          : 'bg-[#FCFBF6] dark:bg-[#041330] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/20 hover:border-[#D99A24]/60'
                      }`}
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                      <span>{t('emblem.ctrlCounterClockwise')}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Speed Multiplier, Presets, 5D Layer Breathing & Parallax Sensitivity */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 rounded-xl bg-[#EFECE0]/85 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/25 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="emblem-speed-range"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#061A40] dark:text-[#F7F4E8]"
                    >
                      <Gauge className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                      <span>{t('emblem.ctrlSpeed')}</span>
                    </label>
                    <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                      {backdrop3D.speedMultiplier.toFixed(2)}×
                    </span>
                  </div>

                  <input
                    id="emblem-speed-range"
                    type="range"
                    min={0.25}
                    max={2.5}
                    step={0.05}
                    value={backdrop3D.speedMultiplier}
                    onChange={(e) =>
                      updateBackdrop3D({ speedMultiplier: Number(e.target.value) })
                    }
                    className="w-full h-2 rounded-lg accent-[#D99A24] cursor-pointer"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {SPEED_PRESETS.map((preset) => {
                        const isPresetActive =
                          Math.abs(backdrop3D.speedMultiplier - preset) < 0.03;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => updateBackdrop3D({ speedMultiplier: preset })}
                            aria-pressed={isPresetActive}
                            className={`px-2.5 py-1 rounded-md font-mono-tabular text-[11px] font-medium transition-corporate cursor-pointer border ${
                              isPresetActive
                                ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/80'
                                : 'bg-[#FCFBF6] dark:bg-[#061A40] text-[#2B3D5E] dark:text-[#C9CCD0] border-[#061A40]/15 dark:border-[#C9CCD0]/20 hover:border-[#D99A24]'
                            }`}
                          >
                            {preset.toFixed(preset % 1 === 0 ? 1 : 2)}×
                          </button>
                        );
                      })}
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#536480] dark:text-[#98A9C4]">
                      0.25× – 2.50×
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-[#EFECE0]/85 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/25 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="emblem-depth-range"
                        className="text-xs font-medium text-[#061A40] dark:text-[#F7F4E8]"
                      >
                        {t('emblem.ctrlDepth')}
                      </label>
                      <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                        {Math.round(backdrop3D.depthExpansion * 100)}%
                      </span>
                    </div>
                    <input
                      id="emblem-depth-range"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={backdrop3D.depthExpansion}
                      onChange={(e) =>
                        updateBackdrop3D({ depthExpansion: Number(e.target.value) })
                      }
                      className="w-full h-2 rounded-lg accent-[#D99A24] cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#EFECE0]/85 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/25 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="emblem-parallax-range"
                        className="text-xs font-medium text-[#061A40] dark:text-[#F7F4E8]"
                      >
                        {t('emblem.ctrlParallax')}
                      </label>
                      <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                        {Math.round(backdrop3D.tiltIntensity * 100)}%
                      </span>
                    </div>
                    <input
                      id="emblem-parallax-range"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={backdrop3D.tiltIntensity}
                      onChange={(e) =>
                        updateBackdrop3D({ tiltIntensity: Number(e.target.value) })
                      }
                      className="w-full h-2 rounded-lg accent-[#D99A24] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EmblemAnatomyModal
        open={emblemModalOpen}
        onClose={() => setEmblemModalOpen(false)}
      />
    </section>
  );
}
