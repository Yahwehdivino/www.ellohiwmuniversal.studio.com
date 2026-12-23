import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

interface BrandLogoProps {
  variant?: 'full' | 'compact' | 'icon';
  showCorporation?: boolean;
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Official Brand Logo Container for JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION.
 * Preserves the exact original logo file (/assets/aistudio/Designer__6__fb10f980.png),
 * keeping its proportions, colors, and visual elements intact without modification or filters.
 */
export function BrandLogo({
  variant = 'full',
  showCorporation = true,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const { brandAssets } = useApp();
  const primarySrc = brandAssets.primaryLogoUrl || BRAND.officialLogoPath;
  const iconSrc = brandAssets.iconLogoUrl || BRAND.officialLogoPath;

  if (variant === 'icon') {
    return (
      <div
        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D99A24]/55 bg-[#061A40] overflow-hidden shrink-0 ${className}`}
        title={`${BRAND.fullName} — ${BRAND.corporation}`}
      >
        <img
          src={iconSrc}
          alt={`${BRAND.fullName} — ${BRAND.corporation}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D99A24]/60 bg-[#061A40] overflow-hidden shrink-0">
          <img
            src={iconSrc}
            alt={BRAND.fullName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </span>
        <span className="font-display text-sm sm:text-base font-semibold tracking-wide text-[#061A40] dark:text-[#F7F4E8]">
          {BRAND.fullName}
        </span>
      </div>
    );
  }

  const imageDimensions = size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-20 h-20 sm:w-24 sm:h-24';

  return (
    <div className={`flex flex-wrap items-center gap-4 sm:gap-5 ${className}`}>
      <div
        className={`${imageDimensions} rounded-xl border border-[#D99A24]/55 bg-[#061A40] overflow-hidden shrink-0 flex items-center justify-center shadow-sm`}
      >
        <img
          src={primarySrc}
          alt={`${BRAND.fullName} — ${BRAND.corporation}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>

      {showCorporation && (
        <div className="space-y-1 min-w-0">
          <div className="font-display text-lg sm:text-xl font-semibold tracking-wider text-gold-gradient">
            {BRAND.fullName}
          </div>
          <div className="text-xs tracking-[0.18em] text-[#2B3D5E] dark:text-[#C9CCD0]">
            {BRAND.corporation}
          </div>
        </div>
      )}
    </div>
  );
}
