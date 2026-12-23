import { useEffect, useMemo, useState } from 'react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

function resolveServiceImage(division: string): string {
  const normalized = division.toLowerCase();
  if (normalized.includes('divine') || normalized.includes('maison')) {
    return BRAND.media.divisionDivineMaison;
  }
  if (normalized.includes('essencetech') || normalized.includes('tecnolog')) {
    return BRAND.media.essenceTechWearable;
  }
  if (normalized.includes('wellness') || normalized.includes('bienestar')) {
    return BRAND.media.divisionUniversalWellness;
  }
  if (normalized.includes('margarita') || normalized.includes('hope') || normalized.includes('fundaci')) {
    return BRAND.media.foundationExcursionMeals;
  }
  if (normalized.includes('celestiar') || normalized.includes('studio')) {
    return BRAND.media.divisionCelestiarStudios;
  }
  if (normalized.includes('aeterlum')) {
    return BRAND.media.divisionAeterlumHeritage;
  }
  return BRAND.media.heroArchitecture;
}

export function ServicesSection() {
  const { language, publicServices, t } = useApp();
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeServices = useMemo(
    () => publicServices.filter((s) => s.active).sort((a, b) => a.order - b.order),
    [publicServices]
  );

  const divisions = useMemo(() => {
    const set = new Set(activeServices.map((s) => s.division));
    return Array.from(set);
  }, [activeServices]);

  useEffect(() => {
    const onFilterServices = (event: Event) => {
      const custom = event as CustomEvent<{ division?: string }>;
      const targetDivision = custom.detail?.division;
      if (!targetDivision || targetDivision === 'all') {
        setSelectedDivision('all');
        return;
      }
      const normalizedTarget = targetDivision.trim().toLowerCase();
      const matched = divisions.find(
        (d) =>
          d.trim().toLowerCase() === normalizedTarget ||
          d.trim().toLowerCase().includes(normalizedTarget) ||
          normalizedTarget.includes(d.trim().toLowerCase())
      );
      setSelectedDivision(matched ?? 'all');
    };

    window.addEventListener('ellohiwm:filter-services', onFilterServices as EventListener);
    return () => {
      window.removeEventListener('ellohiwm:filter-services', onFilterServices as EventListener);
    };
  }, [divisions]);

  const filtered = useMemo(() => {
    if (selectedDivision === 'all') return activeServices;
    return activeServices.filter((s) => s.division === selectedDivision);
  }, [activeServices, selectedDivision]);

  return (
    <section
      id="servicios"
      aria-labelledby="heading-servicios"
      className="py-16 lg:py-24 border-b border-[#061A40]/12 dark:border-[#D99A24]/20 section-veil scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('services.kicker')}
            </p>
            <h2
              id="heading-servicios"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8]"
            >
              {t('services.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
              {t('services.subtitle')}
            </p>
          </div>

          {/* Interactive Division Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/10 dark:border-[#C9CCD0]/12"
            role="tablist"
            aria-label={t('common.division')}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDivision === 'all'}
              onClick={() => setSelectedDivision('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                selectedDivision === 'all'
                  ? 'bg-[#06489A] text-[#F7F4E8]'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
              }`}
            >
              {t('services.allDivisions')}
            </button>
            {divisions.map((div) => (
              <button
                key={div}
                type="button"
                role="tab"
                aria-selected={selectedDivision === div}
                onClick={() => setSelectedDivision(div)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-corporate whitespace-nowrap cursor-pointer ${
                  selectedDivision === div
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                {div}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl p-10 text-center surface-card text-sm text-[#536480] dark:text-[#C9CCD0]">
            {t('services.empty')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, idx) => {
              const title = language === 'es' ? service.titleEs : service.titleEn;
              const description =
                language === 'es' ? service.descriptionEs : service.descriptionEn;
              const imgSrc = resolveServiceImage(service.division);
              const isBroken = Boolean(failedImages[service.id]);

              return (
                <article
                  key={service.id}
                  className="group rounded-2xl overflow-hidden surface-card hover:border-[#D99A24]/60 transition-corporate flex flex-col justify-between"
                >
                  <div>
                    <figure className="relative aspect-[16/10] w-full overflow-hidden bg-[#041330] border-b border-[#061A40]/10 dark:border-[#D99A24]/20">
                      {!isBroken ? (
                        <img
                          src={imgSrc}
                          alt={`${title} — ${service.division}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-corporate"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330]" />
                      )}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#030E24]/85 via-[#030E24]/20 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <figcaption className="absolute bottom-0 inset-x-0 px-5 py-3 flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#F7F4E8] truncate">
                          {service.division}
                        </span>
                        <span className="font-mono-tabular font-semibold text-[#FFD86A] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </figcaption>
                    </figure>

                    <div className="p-6 space-y-2.5">
                      <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                        {description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
