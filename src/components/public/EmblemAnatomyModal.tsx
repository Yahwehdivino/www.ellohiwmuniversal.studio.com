import { useCallback, useEffect, useState } from 'react';
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crosshair,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react';
import { BRAND, EMBLEM_SYMBOLIC_LAYERS } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { EmblemScene3D } from '../three/EmblemScene3D';

interface EmblemAnatomyModalProps {
  open: boolean;
  initialLayerId?: string;
  onClose: () => void;
}

type ViewMode = '3d' | '2d';

export function EmblemAnatomyModal({
  open,
  initialLayerId,
  onClose,
}: EmblemAnatomyModalProps) {
  const { language, brandAssets, t } = useApp();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('3d');
  const [explodedAmount, setExplodedAmount] = useState(0.28);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showMarkers, setShowMarkers] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [focusRequestId, setFocusRequestId] = useState(0);

  useEffect(() => {
    if (!open) return;
    if (initialLayerId) {
      const found = EMBLEM_SYMBOLIC_LAYERS.findIndex((layer) => layer.id === initialLayerId);
      if (found >= 0) setSelectedIndex(found);
    }
    setViewMode('3d');
  }, [open, initialLayerId]);

  // Lock body scroll while immersive modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const selectIndexAndFocus = useCallback((idx: number) => {
    setSelectedIndex(idx);
    setFocusRequestId((prev) => prev + 1);
  }, []);

  const handleSelectLayerById = useCallback((layerId: string) => {
    const found = EMBLEM_SYMBOLIC_LAYERS.findIndex((layer) => layer.id === layerId);
    if (found >= 0) {
      setSelectedIndex(found);
      setDockCollapsed(false);
    }
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      const next = (prev - 1 + EMBLEM_SYMBOLIC_LAYERS.length) % EMBLEM_SYMBOLIC_LAYERS.length;
      return next;
    });
    setFocusRequestId((prev) => prev + 1);
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % EMBLEM_SYMBOLIC_LAYERS.length);
    setFocusRequestId((prev) => prev + 1);
  }, []);

  const handleResetView = useCallback(() => {
    setExplodedAmount(0);
    setResetSignal((prev) => prev + 1);
  }, []);

  const handleFocusLayer = useCallback(() => {
    setFocusRequestId((prev) => prev + 1);
  }, []);

  // Keyboard shortcuts: Esc close, Arrows step layers, H toggle bottom dock
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && !isInput) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' && !isInput) {
        e.preventDefault();
        handlePrev();
      } else if ((e.key === 'h' || e.key === 'H') && !isInput && viewMode === '3d') {
        e.preventDefault();
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, handleNext, handlePrev, viewMode]);

  if (!open) return null;

  const activeLayer = EMBLEM_SYMBOLIC_LAYERS[selectedIndex] || EMBLEM_SYMBOLIC_LAYERS[0];
  const logoSrc = brandAssets.primaryLogoUrl || BRAND.officialLogoPath;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#030E26]/90"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emblem-3d-modal-title"
    >
      <div
        className="fixed inset-0"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-6xl h-[90vh] max-h-[860px] flex flex-col rounded-2xl overflow-hidden border border-[#D99A24]/55 bg-[#051535] text-[#F7F4E8] shadow-2xl">
        {/* Top Modal Header — Compact, solid surface (zero backdrop-blur over WebGL) */}
        <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#D99A24]/30 bg-[#061A40]">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={logoSrc}
              alt={`${BRAND.fullName}`}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded object-contain border border-[#D99A24]/50 bg-[#041330] shrink-0"
            />
            <div className="min-w-0">
              <h2
                id="emblem-3d-modal-title"
                className="font-display text-sm sm:text-base font-semibold text-[#F7F4E8] truncate"
              >
                {t('emblem.modalTitle')}
              </h2>
              <p className="text-[11px] text-[#C9CCD0] truncate">
                {BRAND.fullName} · {BRAND.corporation}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* 3D Interactive vs Official Unaltered 2D Reference switcher */}
            <div
              role="tablist"
              aria-label={t('emblem.modalTitle')}
              className="inline-flex rounded-lg p-0.5 border border-[#D99A24]/35 bg-[#041330]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-corporate cursor-pointer whitespace-nowrap ${
                  viewMode === '3d'
                    ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/60'
                    : 'text-[#C9CCD0] hover:text-[#F7F4E8] border border-transparent'
                }`}
              >
                <Box className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                <span>{t('emblem.mode3d')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '2d'}
                onClick={() => setViewMode('2d')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-corporate cursor-pointer whitespace-nowrap ${
                  viewMode === '2d'
                    ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/60'
                    : 'text-[#C9CCD0] hover:text-[#F7F4E8] border border-transparent'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                <span>{t('emblem.mode2d')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.cancel')}
              className="p-2 rounded-lg text-[#C9CCD0] hover:text-[#F7F4E8] hover:bg-white/10 transition-corporate cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Main Stage */}
        {viewMode === '3d' ? (
          <div className="relative flex-1 min-h-0 bg-[#051535]">
            {/* Full-bleed unobstructed Three.js Canvas */}
            <EmblemScene3D
              selectedLayerId={activeLayer.id}
              explodedAmount={explodedAmount}
              resetSignal={resetSignal}
              focusRequestId={focusRequestId}
              onSelectLayer={handleSelectLayerById}
            />

            {/* Minimal static interaction hint in top-left corner (no backdrop-blur) */}
            <div className="pointer-events-none absolute top-3 left-3 sm:left-4 z-10 px-3 py-1.5 rounded-md bg-[#041330]/90 border border-[#D99A24]/30 text-[11px] text-[#C9CCD0]">
              {t('emblem.controlsHint')}
            </div>

            {/* Single Collapsible Bottom Control Dock — Zero side-panel occlusion */}
            <div className="absolute bottom-3 inset-x-3 sm:inset-x-4 z-20 flex flex-col items-center pointer-events-none">
              <div className="pointer-events-auto w-full max-w-5xl rounded-xl border border-[#D99A24]/45 bg-[#061A40]/95 shadow-xl overflow-hidden">
                {/* Dock Header Strip (always visible, toggles expand/collapse) */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#D99A24]/20">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono-tabular text-xs font-semibold text-[#FFD86A] shrink-0">
                      {activeLayer.index} / 0{EMBLEM_SYMBOLIC_LAYERS.length}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-[#F7F4E8] truncate">
                      {language === 'es' ? activeLayer.titleEs : activeLayer.titleEn}
                    </span>
                    <span className="hidden md:inline text-xs text-[#C9CCD0] truncate">
                      · {language === 'es' ? activeLayer.categoryEs : activeLayer.categoryEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t('emblem.previous')}
                      className="p-1.5 rounded-md border border-[#C9CCD0]/20 hover:border-[#D99A24] text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t('emblem.next')}
                      className="p-1.5 rounded-md border border-[#C9CCD0]/20 hover:border-[#D99A24] text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleFocusLayer}
                      className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#D99A24]/45 hover:bg-[#06489A] text-xs font-medium text-[#FFD86A] transition-corporate cursor-pointer whitespace-nowrap"
                    >
                      <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('emblem.focusLayer')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetView}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#C9CCD0]/20 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">{t('emblem.resetCamera')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDockCollapsed((prev) => !prev)}
                      aria-expanded={!dockCollapsed}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#041330] border border-[#D99A24]/35 hover:border-[#FFD86A] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer whitespace-nowrap"
                    >
                      {dockCollapsed ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                          <span className="hidden sm:inline">{t('emblem.showDock')}</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                          <span className="hidden sm:inline">{t('emblem.hideDock')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Body: Meaning + Exploded Slider + 8-Layer Bar */}
                {!dockCollapsed && (
                  <div className="px-4 py-3.5 space-y-3.5">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                      <div className="lg:col-span-8 space-y-1.5">
                        <p className="text-xs sm:text-sm leading-relaxed text-[#E4E7EE]">
                          {language === 'es' ? activeLayer.meaningEs : activeLayer.meaningEn}
                        </p>
                        <p className="text-[11px] text-[#C9CCD0]">
                          <span>{t('emblem.paletteLabel')}: </span>
                          <span className="font-medium text-[#FFD86A]">
                            {language === 'es'
                              ? activeLayer.paletteRefEs
                              : activeLayer.paletteRefEn}
                          </span>
                        </p>
                      </div>

                      {/* Exploded View Separation Slider */}
                      <div className="lg:col-span-4 rounded-lg p-3 bg-[#041330] border border-[#D99A24]/25 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor="emblem-exploded-slider"
                            className="inline-flex items-center gap-1.5 font-medium text-[#F7F4E8]"
                          >
                            <Layers className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                            <span>{t('emblem.explodedLabel')}</span>
                          </label>
                          <span className="font-mono-tabular text-[#FFD86A]">
                            {Math.round(explodedAmount * 100)}%
                          </span>
                        </div>
                        <input
                          id="emblem-exploded-slider"
                          type="range"
                          min={0}
                          max={100}
                          step={1}
                          value={Math.round(explodedAmount * 100)}
                          onChange={(e) => setExplodedAmount(Number(e.target.value) / 100)}
                          className="w-full accent-[#D99A24] cursor-pointer"
                        />
                        <div className="flex items-center justify-between text-[10px] text-[#98A9C4]">
                          <span>{t('emblem.assembled')}</span>
                          <span>{t('emblem.exploded')}</span>
                        </div>
                      </div>
                    </div>

                    {/* 8-Layer Compact Selector Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 pt-1 border-t border-[#C9CCD0]/12">
                      {EMBLEM_SYMBOLIC_LAYERS.map((layer, idx) => {
                        const isActive = idx === selectedIndex;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => selectIndexAndFocus(idx)}
                            aria-pressed={isActive}
                            className={`text-left px-2.5 py-2 rounded-lg text-[11px] transition-corporate flex items-center gap-1.5 cursor-pointer ${
                              isActive
                                ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/75'
                                : 'bg-[#041330]/80 text-[#C9CCD0] hover:text-[#F7F4E8] hover:bg-[#06489A]/40 border border-transparent'
                            }`}
                          >
                            <span className="font-mono-tabular text-[#FFD86A] shrink-0">
                              {layer.index}
                            </span>
                            <span className="truncate font-medium">
                              {language === 'es' ? layer.titleEs : layer.titleEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Official Unaltered 2D Reference Tab */
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-[#051535]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start max-w-5xl mx-auto">
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-[#D99A24]/55 bg-[#041330]">
                  <img
                    src={logoSrc}
                    alt={`${BRAND.fullName} — ${BRAND.corporation}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />

                  {showMarkers &&
                    EMBLEM_SYMBOLIC_LAYERS.map((layer, idx) => {
                      const isActive = idx === selectedIndex;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          aria-label={`${layer.index}. ${
                            language === 'es' ? layer.titleEs : layer.titleEn
                          }`}
                          aria-pressed={isActive}
                          style={{ left: `${layer.x}%`, top: `${layer.y}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono-tabular text-xs font-semibold flex items-center justify-center border transition-corporate cursor-pointer ${
                            isActive
                              ? 'bg-[#D99A24] text-[#061A40] border-[#F7F4E8] scale-110 shadow-md z-20'
                              : 'bg-[#061A40]/90 text-[#FFD86A] border-[#D99A24]/80 hover:bg-[#06489A] hover:scale-105 z-10'
                          }`}
                        >
                          {layer.number}
                        </button>
                      );
                    })}
                </div>

                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-[#C9CCD0]">
                    {BRAND.fullName} · {BRAND.corporation}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMarkers((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer whitespace-nowrap"
                  >
                    {showMarkers ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('emblem.hideMarkers')}</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('emblem.showMarkers')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono-tabular text-[#FFD86A]">
                      {t('emblem.layerOf')} {activeLayer.index} / 0{EMBLEM_SYMBOLIC_LAYERS.length}
                    </span>
                    <span className="text-[#C9CCD0]">
                      {language === 'es' ? activeLayer.categoryEs : activeLayer.categoryEn}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F7F4E8]">
                    {language === 'es' ? activeLayer.titleEs : activeLayer.titleEn}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#E4E7EE]">
                    {language === 'es' ? activeLayer.meaningEs : activeLayer.meaningEn}
                  </p>

                  <div className="pt-3 border-t border-[#C9CCD0]/15 text-xs space-y-1">
                    <span className="text-[#98A9C4] block">{t('emblem.paletteLabel')}</span>
                    <span className="font-medium text-[#FFD86A]">
                      {language === 'es' ? activeLayer.paletteRefEs : activeLayer.paletteRefEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>{t('emblem.previous')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] border border-[#D99A24]/60 text-xs font-medium transition-corporate cursor-pointer"
                    >
                      <span>{t('emblem.next')}</span>
                      <ChevronRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C9CCD0]/15 space-y-2">
                  <p className="text-xs text-[#98A9C4]">{t('emblem.selectHint')}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {EMBLEM_SYMBOLIC_LAYERS.map((layer, idx) => {
                      const isActive = idx === selectedIndex;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className={`text-left px-3 py-2 rounded-lg text-xs transition-corporate flex items-baseline gap-2.5 cursor-pointer ${
                            isActive
                              ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/65'
                              : 'text-[#C9CCD0] hover:bg-white/8 border border-transparent'
                          }`}
                        >
                          <span className="font-mono-tabular shrink-0 text-[#FFD86A]">
                            {layer.index}
                          </span>
                          <span className="truncate font-medium">
                            {language === 'es' ? layer.titleEs : layer.titleEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
