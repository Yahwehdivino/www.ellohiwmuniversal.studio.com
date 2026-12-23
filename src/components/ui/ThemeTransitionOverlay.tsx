import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

export function ThemeTransitionOverlay() {
  const { theme } = useApp();
  const [animating, setAnimating] = useState(false);
  const [displayTheme, setDisplayTheme] = useState(theme);
  const prevThemeRef = useRef(theme);

  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    setDisplayTheme(theme);
    setAnimating(true);

    const timer = window.setTimeout(() => {
      setAnimating(false);
    }, 750);

    return () => window.clearTimeout(timer);
  }, [theme]);

  if (!animating) return null;

  const bgGradient =
    displayTheme === 'kai'
      ? 'from-[#022018] via-[#052F24] to-[#011410]'
      : displayTheme === 'dark'
        ? 'from-[#041330] via-[#061A40] to-[#020b1c]'
        : 'from-[#F7F4E8] via-[#FCFBF6] to-[#EFECE0];';

  const badgeText =
    displayTheme === 'kai'
      ? 'KAI Jade Sanctuary'
      : displayTheme === 'dark'
        ? 'Deep Obsidian Dark'
        : 'Diamond Light Mode';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${bgGradient} transition-opacity duration-700 ease-out animate-theme-reveal`}
        style={{
          clipPath: 'circle(150% at 50% 50%)',
          animation: 'kaiThemeReveal 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      />
      <div className="relative z-10 px-6 py-3 rounded-xl bg-[#04122d]/85 dark:bg-[#022018]/90 border border-[#D99A24]/60 backdrop-blur-md shadow-2xl animate-fade-in text-center">
        <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#FFD86A]">
          {badgeText}
        </p>
      </div>

      <style>{`
        @keyframes kaiThemeReveal {
          0% {
            clip-path: circle(0% at 50% 50%);
            opacity: 0.95;
          }
          100% {
            clip-path: circle(150% at 50% 50%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
