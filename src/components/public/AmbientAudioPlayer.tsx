import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Droplets,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Timer,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AMBIENT_MELODY_TRACKS,
  AmbientTrackCategory,
  HarmonicAudioEngine,
  NatureSoundType,
} from '../../utils/harmonicAudioEngine';

const STORAGE_TRACK_KEY = 'ellohiwm_ambient_track';
const STORAGE_VOLUME_KEY = 'ellohiwm_ambient_volume';
const STORAGE_NATURE_KEY = 'ellohiwm_ambient_nature_blend';
const TIMER_OPTIONS_MINUTES = [0, 5, 15, 30] as const;

type ChannelFilter = 'all' | AmbientTrackCategory;

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AmbientAudioPlayer() {
  const { language, t } = useApp();
  const engineRef = useRef<HarmonicAudioEngine | null>(null);

  const [trackId, setTrackId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_TRACK_KEY);
      if (saved && AMBIENT_MELODY_TRACKS.some((tr) => tr.id === saved)) {
        return saved;
      }
    } catch {
      // Fallback to default track
    }
    return AMBIENT_MELODY_TRACKS[0].id;
  });

  const [natureBlend, setNatureBlend] = useState<NatureSoundType>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_NATURE_KEY);
      if (saved === 'none' || saved === 'ocean' || saved === 'river' || saved === 'rain') {
        return saved;
      }
    } catch {
      // Fallback to none
    }
    return 'none';
  });

  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_VOLUME_KEY));
      if (!Number.isNaN(saved) && saved >= 0 && saved <= 1) {
        return saved;
      }
    } catch {
      // Fallback to default volume
    }
    return 0.45;
  });

  const [activeCategory, setActiveCategory] = useState<ChannelFilter>('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [bars, setBars] = useState<number[]>([0.2, 0.2, 0.2, 0.2]);

  const currentIndex = Math.max(
    0,
    AMBIENT_MELODY_TRACKS.findIndex((tr) => tr.id === trackId)
  );
  const currentTrack = AMBIENT_MELODY_TRACKS[currentIndex] ?? AMBIENT_MELODY_TRACKS[0];
  const currentTitle = language === 'es' ? currentTrack.titleEs : currentTrack.titleEn;
  const currentMood = language === 'es' ? currentTrack.moodEs : currentTrack.moodEn;
  const currentTuning =
    currentTrack.category === 'nature' ? t('ambient.natureTag') : currentTrack.tuningLabel;

  const visibleTracks = useMemo(() => {
    if (activeCategory === 'all') return AMBIENT_MELODY_TRACKS;
    return AMBIENT_MELODY_TRACKS.filter((tr) => tr.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const engine = new HarmonicAudioEngine();
    engine.setVolume(volume);
    engine.setNatureBlend(natureBlend);
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // Initialize engine once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_TRACK_KEY, trackId);
    } catch {
      // Ignore storage errors
    }
  }, [trackId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_NATURE_KEY, natureBlend);
    } catch {
      // Ignore storage errors
    }
    engineRef.current?.setNatureBlend(natureBlend);
  }, [natureBlend]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(volume));
    } catch {
      // Ignore storage errors
    }
    engineRef.current?.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    engineRef.current?.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => {
    if (!isPlaying || isMuted) {
      setBars([0.18, 0.18, 0.18, 0.18]);
      return;
    }

    let rafId = 0;
    let lastSample = 0;
    const sample = (timestamp: number) => {
      if (timestamp - lastSample > 85) {
        lastSample = timestamp;
        const engine = engineRef.current;
        if (engine) {
          setBars(engine.getLiveBars(4));
        }
      }
      rafId = window.requestAnimationFrame(sample);
    };

    rafId = window.requestAnimationFrame(sample);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isMuted]);

  useEffect(() => {
    if (!isPlaying || remainingSeconds <= 0) return;

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          engineRef.current?.pause();
          setIsPlaying(false);
          setTimerMinutes(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isPlaying, remainingSeconds]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const handleTogglePlay = async () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
      return;
    }

    const started = await engine.start(currentTrack);
    if (started) {
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = async (nextTrackId: string) => {
    const found = AMBIENT_MELODY_TRACKS.find((tr) => tr.id === nextTrackId);
    if (!found) return;
    setTrackId(found.id);
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      await engine.setTrack(found);
    } else {
      const started = await engine.start(found);
      if (started) {
        setIsPlaying(true);
      }
    }
  };

  const handleStepTrack = (delta: number) => {
    const total = AMBIENT_MELODY_TRACKS.length;
    const nextIdx = (currentIndex + delta + total) % total;
    void handleSelectTrack(AMBIENT_MELODY_TRACKS[nextIdx].id);
  };

  const handleSelectTimer = (minutes: number) => {
    setTimerMinutes(minutes);
    setRemainingSeconds(minutes * 60);
  };

  const volumePercent = Math.round((isMuted ? 0 : volume) * 100);
  const canBlendNature = currentTrack.category !== 'nature';
  const natureLabelMap: Record<Exclude<NatureSoundType, 'none'>, string> = {
    ocean: t('ambient.natureOcean'),
    river: t('ambient.natureRiver'),
    rain: t('ambient.natureRain'),
  };
  const activeNatureSubtitle =
    canBlendNature && natureBlend !== 'none' ? ` + ${natureLabelMap[natureBlend]}` : '';

  return (
    <aside
      aria-label={t('ambient.regionLabel')}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]"
    >
      {/* Expanded Deep-Wellness Audio Player Panel */}
      {expanded && (
        <div
          id="ambient-audio-panel"
          className="w-[324px] sm:w-[376px] rounded-2xl surface-card-gold shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A5510] dark:text-[#FFD86A] truncate">
                {t('ambient.kicker')}
              </p>
              <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8] truncate">
                {t('ambient.title')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={t('ambient.collapse')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate shrink-0 cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Channel Category Tabs */}
          <div className="px-3 pt-3">
            <div
              className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/10 dark:border-[#D99A24]/20"
              role="tablist"
              aria-label={t('ambient.categoriesLabel')}
            >
              {(
                [
                  { id: 'all', label: t('ambient.catAll') },
                  { id: 'harmonic', label: t('ambient.catHarmonic') },
                  { id: 'bowls', label: t('ambient.catBowls') },
                  { id: 'nature', label: t('ambient.catNature') },
                ] as const
              ).map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-2 py-1.5 text-[11px] font-medium rounded-md transition-corporate whitespace-nowrap truncate cursor-pointer ${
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

          {/* Curated Channels List */}
          <div
            className="p-3 space-y-1.5 max-h-[246px] overflow-y-auto"
            role="listbox"
            aria-label={t('ambient.tracksLabel')}
          >
            {visibleTracks.map((track) => {
              const selected = track.id === currentTrack.id;
              const title = language === 'es' ? track.titleEs : track.titleEn;
              const mood = language === 'es' ? track.moodEs : track.moodEn;
              const tuning =
                track.category === 'nature' ? t('ambient.natureTag') : track.tuningLabel;

              return (
                <button
                  key={track.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => void handleSelectTrack(track.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition-corporate flex items-center justify-between gap-3 cursor-pointer ${
                    selected
                      ? 'bg-[#06489A] text-[#F7F4E8] border-[#D99A24]/70'
                      : 'bg-[#F7F4E8]/80 dark:bg-[#041330]/70 text-[#061A40] dark:text-[#F7F4E8] border-[#061A40]/10 dark:border-[#D99A24]/20 hover:border-[#D99A24]'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-tabular text-[11px] font-semibold ${
                          selected ? 'text-[#FFD86A]' : 'text-[#8A5510] dark:text-[#FFD86A]'
                        }`}
                      >
                        {track.index}
                      </span>
                      <span className="font-display text-sm font-semibold truncate">{title}</span>
                    </div>
                    <p
                      className={`text-[11px] truncate ${
                        selected
                          ? 'text-[#E2E6EE]'
                          : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                    >
                      {tuning} · {mood}
                    </p>
                  </div>

                  {selected && isPlaying ? (
                    <span className="text-[11px] font-medium text-[#FFD86A] whitespace-nowrap shrink-0">
                      {t('ambient.playingShort')}
                    </span>
                  ) : track.mode === 'bowls' ? (
                    <Bell
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-[#FFD86A]' : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                      aria-hidden="true"
                    />
                  ) : track.mode === 'ocean' ? (
                    <Waves
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-[#FFD86A]' : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                      aria-hidden="true"
                    />
                  ) : track.mode === 'river' ? (
                    <Droplets
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-[#FFD86A]' : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                      aria-hidden="true"
                    />
                  ) : track.mode === 'rain' ? (
                    <CloudRain
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-[#FFD86A]' : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Play
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-[#FFD86A]' : 'text-[#536480] dark:text-[#C9CCD0]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Optional Nature Background Layer for Melodies & Tibetan Singing Bowls */}
          {canBlendNature && (
            <div className="px-4 py-2.5 border-t border-[#061A40]/10 dark:border-[#D99A24]/20 flex items-center justify-between gap-2 bg-[#F7F4E8]/70 dark:bg-[#061A40]/65">
              <span className="text-[11px] font-medium text-[#536480] dark:text-[#C9CCD0] whitespace-nowrap">
                {t('ambient.natureBlendLabel')}
              </span>
              <div
                className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#D99A24]/20"
                role="group"
                aria-label={t('ambient.natureBlendLabel')}
              >
                {(
                  [
                    { id: 'none', label: t('ambient.natureNone') },
                    { id: 'ocean', label: t('ambient.natureOcean') },
                    { id: 'river', label: t('ambient.natureRiver') },
                    { id: 'rain', label: t('ambient.natureRain') },
                  ] as const
                ).map((opt) => {
                  const active = natureBlend === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNatureBlend(opt.id)}
                      className={`px-2 py-1 text-[11px] font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#06489A] text-[#F7F4E8]'
                          : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Transport, Volume & Timer Controls */}
          <div className="px-4 py-3.5 border-t border-[#061A40]/12 dark:border-[#D99A24]/20 space-y-3.5 bg-[#EFECE0]/60 dark:bg-[#041330]/75">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStepTrack(-1)}
                  aria-label={t('ambient.previous')}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => void handleTogglePlay()}
                  aria-label={isPlaying ? t('ambient.pause') : t('ambient.play')}
                  className="inline-flex items-center gap-2 px-4 h-9 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/65 transition-corporate whitespace-nowrap cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                      <span>{t('ambient.pause')}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                      <span>{t('ambient.play')}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleStepTrack(1)}
                  aria-label={t('ambient.next')}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-[#061A40] dark:text-[#F7F4E8] hover:border-[#D99A24] transition-corporate cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <span className="font-mono-tabular text-xs text-[#536480] dark:text-[#C9CCD0]">
                {remainingSeconds > 0 ? formatSeconds(remainingSeconds) : currentTuning}
              </span>
            </div>

            {/* Volume slider */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? t('ambient.unmute') : t('ambient.mute')}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#061A40] dark:text-[#F7F4E8] hover:text-[#8A5510] dark:hover:text-[#FFD86A] transition-corporate cursor-pointer shrink-0"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <label htmlFor="ambient-volume-slider" className="sr-only">
                {t('ambient.volume')}
              </label>
              <input
                id="ambient-volume-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={volumePercent}
                onChange={(e) => {
                  const next = Number(e.target.value) / 100;
                  setVolume(next);
                  if (next > 0 && isMuted) setIsMuted(false);
                }}
                className="flex-1 h-1.5 accent-[#06489A] dark:accent-[#FFD86A] cursor-pointer"
              />

              <span className="font-mono-tabular text-xs text-[#2B3D5E] dark:text-[#C9CCD0] w-9 text-right shrink-0">
                {volumePercent}%
              </span>
            </div>

            {/* Calm Timer Selector */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#061A40]/10 dark:border-[#D99A24]/15">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#536480] dark:text-[#C9CCD0] whitespace-nowrap">
                <Timer className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                <span>{t('ambient.timerLabel')}</span>
              </span>
              <div
                className="flex items-center gap-1"
                role="group"
                aria-label={t('ambient.timerLabel')}
              >
                {TIMER_OPTIONS_MINUTES.map((mins) => {
                  const active = timerMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => handleSelectTimer(mins)}
                      className={`px-2 py-1 text-[11px] font-mono-tabular font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#06489A] text-[#F7F4E8]'
                          : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                      }`}
                    >
                      {mins === 0 ? t('ambient.timerOff') : `${mins}m`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compact Always-Accessible Floating Control Bar */}
      <div className="inline-flex items-center gap-2 p-1.5 rounded-xl surface-card-gold shadow-xl">
        <button
          type="button"
          onClick={() => void handleTogglePlay()}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? t('ambient.pause') : t('ambient.play')}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] border border-[#D99A24]/60 transition-corporate shrink-0 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 text-[#FFD86A] translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="ambient-audio-panel"
          className="flex items-center gap-2.5 pr-2.5 py-1 text-left min-w-0 cursor-pointer"
        >
          {/* Live audio frequency level bars driven by AnalyserNode */}
          <span
            className="inline-flex items-end gap-[2px] h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            {bars.map((level, idx) => (
              <span
                key={idx}
                className="w-[3px] rounded-xs bg-[#8A5510] dark:bg-[#FFD86A] origin-bottom transition-transform duration-100"
                style={{
                  height: '100%',
                  transform: `scaleY(${isPlaying && !isMuted ? level : 0.2})`,
                }}
              />
            ))}
          </span>

          <div className="min-w-0 max-w-[160px] sm:max-w-[200px]">
            <span className="font-display text-xs font-semibold text-[#061A40] dark:text-[#F7F4E8] block truncate">
              {currentTitle}
            </span>
            <span className="text-[10px] text-[#536480] dark:text-[#C9CCD0] block truncate">
              {isPlaying
                ? `${currentTuning} · ${currentMood}${activeNatureSubtitle}`
                : t('ambient.idleHint')}
            </span>
          </div>

          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#061A40] dark:text-[#F7F4E8] shrink-0">
            {expanded ? (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
        </button>
      </div>
    </aside>
  );
}
