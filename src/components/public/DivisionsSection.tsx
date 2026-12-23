import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Construction, Expand, Mail, Presentation, X } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { CORPORATE_DIVISIONS } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { dispatchOpenPresentation } from './CorporatePresentationModal';

export function DivisionsSection() {
  const { language, t } = useApp();
  const [selectedId, setSelectedId] = useState<string>(CORPORATE_DIVISIONS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [crestLightboxOpen, setCrestLightboxOpen] = useState(false);
  const [constructionModalId, setConstructionModalId] = useState<string | null>(null);

  useEffect(() => {
    if (!crestLightboxOpen && !constructionModalId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCrestLightboxOpen(false);
        setConstructionModalId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [crestLightboxOpen, constructionModalId]);

  useEffect(() => {
    const onSelectDivision = (event: Event) => {
      const customEvent = event as CustomEvent<{ divisionId?: string }>;
      const requestedId = customEvent.detail?.divisionId;
      if (requestedId && CORPORATE_DIVISIONS.some((d) => d.id === requestedId)) {
        setSelectedId(requestedId);
        setConstructionModalId(requestedId);
      }
    };
    window.addEventListener('ellohiwm:select-division', onSelectDivision);
    return () => window.removeEventListener('ellohiwm:select-division', onSelectDivision);
  }, []);

  const handleSelectDivision = (divisionId: string) => {
    setSelectedId(divisionId);
    setConstructionModalId(divisionId);
  };

  const constructionDivision = constructionModalId
    ? CORPORATE_DIVISIONS.find((d) => d.id === constructionModalId) || null
    : null;

  const activeIdx = Math.max(
    0,
    CORPORATE_DIVISIONS.findIndex((div) => div.id === selectedId)
  );
  const activeDivision = CORPORATE_DIVISIONS[activeIdx] || CORPORATE_DIVISIONS[0];

  const activeName = language === 'es' ? activeDivision.nameEs : activeDivision.nameEn;
  const activeSubtitle =
    language === 'es' ? activeDivision.subtitleEs : activeDivision.subtitleEn;
  const activeMotto = language === 'es' ? activeDivision.mottoEs : activeDivision.mottoEn;
  const activeParagraphs =
    language === 'es' ? activeDivision.paragraphsEs : activeDivision.paragraphsEn;
  const activeScopeHeading =
    language === 'es' ? activeDivision.scopeHeadingEs : activeDivision.scopeHeadingEn;
  const activeScope = language === 'es' ? activeDivision.scopeEs : activeDivision.scopeEn;
  const activeNote = language === 'es' ? activeDivision.noteEs : activeDivision.noteEn;
  const activeImageSrc = BRAND.media[activeDivision.imageKey];

  const handleStep = (delta: number) => {
    const nextIdx =
      (activeIdx + delta + CORPORATE_DIVISIONS.length) % CORPORATE_DIVISIONS.length;
    setSelectedId(CORPORATE_DIVISIONS[nextIdx].id);
  };

  return (
    <section
      id="divisiones"
      aria-labelledby="heading-divisiones"
      className="py-16 lg:py-24 border-b border-[#061A40]/12 dark:border-[#D99A24]/20 section-veil scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('divisions.kicker')}
            </p>
            <h2
              id="heading-divisiones"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8]"
            >
              {t('divisions.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#E2E6EE] leading-relaxed max-w-2xl">
              {t('divisions.subtitle')}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col lg:items-end gap-3 text-xs text-[#536480] dark:text-[#C9CCD0]">
            <div>
              <span>{t('divisions.demoTag')}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">
                {CORPORATE_DIVISIONS.length}{' '}
                {language === 'es' ? 'divisiones oficiales' : 'official divisions'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => dispatchOpenPresentation(`division-${activeDivision.id}`)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] border border-[#D99A24]/60 text-xs font-medium transition-corporate whitespace-nowrap self-start lg:self-end cursor-pointer"
            >
              <Presentation className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
              <span>{t('presentation.launchDivisions')}</span>
            </button>
          </div>
        </div>

        {/* Visual 6-Division Photographic Selector Mosaic */}
        <div
          role="tablist"
          aria-label={t('divisions.title')}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CORPORATE_DIVISIONS.map((div) => {
            const isSelected = div.id === activeDivision.id;
            const name = language === 'es' ? div.nameEs : div.nameEn;
            const subtitle = language === 'es' ? div.subtitleEs : div.subtitleEn;
            const motto = language === 'es' ? div.mottoEs : div.mottoEn;
            const src = BRAND.media[div.imageKey];
            const imgBroken = Boolean(failedImages[div.id]);

            return (
              <button
                key={div.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectDivision(div.id)}
                className={`group relative aspect-[16/10] rounded-2xl overflow-hidden text-left transition-corporate cursor-pointer border-2 ${
                  isSelected
                    ? 'border-[#D99A24] shadow-xl'
                    : 'border-[#061A40]/15 dark:border-[#C9CCD0]/15 hover:border-[#D99A24]/65'
                } bg-[#041330]`}
              >
                {!imgBroken ? (
                  <img
                    src={src}
                    alt={name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [div.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-corporate ${
                      isSelected ? 'scale-[1.03]' : 'group-hover:scale-[1.04]'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#041330]" />
                )}

                <div
                  className={`absolute inset-0 pointer-events-none transition-corporate ${
                    isSelected
                      ? 'bg-gradient-to-t from-[#030E24]/92 via-[#030E24]/42 to-[#030E24]/10'
                      : 'bg-gradient-to-t from-[#030E24]/94 via-[#030E24]/52 to-[#030E24]/18 group-hover:via-[#030E24]/38'
                  }`}
                  aria-hidden="true"
                />

                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-semibold text-[#FFD86A]">
                      {div.index} / {div.code}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFD86A]">
                      {language === 'es' ? 'En construcción' : 'Under construction'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#F7F4E8] leading-snug">
                      {name}
                    </h3>
                    <p className="text-xs text-[#E2E6EE] leading-snug">{subtitle}</p>
                    <p className="text-[11px] italic text-[#FFD86A] line-clamp-1 pt-0.5">
                      «{motto}»
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Division Full Editorial Visual Dossier */}
        <article
          role="tabpanel"
          className="rounded-2xl overflow-hidden surface-card-gold"
        >
          {/* Full-Bleed Division Editorial Hero Visual */}
          <figure className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#041330] overflow-hidden border-b border-[#D99A24]/30">
            {!failedImages[`hero-${activeDivision.id}`] ? (
              <img
                src={activeImageSrc}
                alt={`${activeName} — ${activeSubtitle}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [`hero-${activeDivision.id}`]: true,
                  }))
                }
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#041330]" />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#030E24]/95 via-[#030E24]/45 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <p className="font-mono-tabular text-xs font-semibold text-[#FFD86A]">
                  {language === 'es' ? 'División' : 'Division'} {activeDivision.index} / 0
                  {CORPORATE_DIVISIONS.length} · {activeDivision.code} · {activeSubtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F7F4E8]">
                  {activeName}
                </h3>
                <p className="font-display italic text-base sm:text-lg text-[#FFD86A]">
                  «{activeMotto}»
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label={t('emblem.previous')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#041330]/90 hover:bg-[#06489A] border border-[#D99A24]/50 text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t('emblem.previous')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label={t('emblem.next')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] border border-[#D99A24]/70 text-xs font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
                >
                  <span>{t('emblem.next')}</span>
                  <ChevronRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>

          {/* Under Construction Notice Bar inside Active Division Dossier */}
          <div className="px-6 sm:px-8 lg:px-10 py-4 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#EFECE0]/90 dark:bg-[#041330]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#06489A] border border-[#D99A24]/60 flex items-center justify-center shrink-0">
                <Construction className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              </span>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5510] dark:text-[#FFD86A]">
                  {language === 'es'
                    ? 'División en construcción · Próximamente'
                    : 'Division under construction · Coming soon'}
                </p>
                <p className="text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                  {language === 'es'
                    ? `El espacio oficial completo de ${activeName} en ${BRAND.officialDomain} se encuentra en construcción.`
                    : `The full dedicated portal for ${activeName} on ${BRAND.officialDomain} is currently under construction.`}
                </p>
              </div>
            </div>

            <a
              href="#contacto"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/45 hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#FFD86A] transition-corporate whitespace-nowrap self-start sm:self-auto"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'es' ? 'Solicitar información' : 'Request information'}</span>
            </a>
          </div>

          {/* Editorial Narrative & Strategic Scope */}
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
              {activeParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {activeNote && (
                <p className="pt-4 border-t border-[#061A40]/10 dark:border-[#C9CCD0]/14 text-xs leading-relaxed text-[#536480] dark:text-[#C9CCD0]">
                  {activeNote}
                </p>
              )}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                {activeScopeHeading}
              </p>

              {activeDivision.programs ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeDivision.programs.map((prog, idx) => (
                    <div
                      key={prog.nameEs}
                      className="rounded-xl p-4 border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#F7F4E8]/75 dark:bg-[#041330]/75 space-y-1.5"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                          {language === 'es' ? prog.nameEs : prog.nameEn}
                        </h4>
                      </div>
                      {(prog.detailEs || prog.detailEn) && (
                        <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                          {language === 'es' ? prog.detailEs : prog.detailEn}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#061A40] dark:text-[#F7F4E8]">
                  {activeScope.map((line, idx) => (
                    <li
                      key={line}
                      className="rounded-lg px-4 py-3 border border-[#061A40]/10 dark:border-[#C9CCD0]/14 bg-[#F7F4E8]/70 dark:bg-[#041330]/70 flex items-baseline gap-2.5"
                    >
                      <span
                        className="text-[#8A5510] dark:text-[#FFD86A] font-mono-tabular text-xs shrink-0"
                        aria-hidden="true"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-snug">{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </article>

        {/* Bespoke Haute Perfumery Corporate Crest & Brand Seal Showcase */}
        <article
          aria-labelledby="heading-insignia-perfumeria"
          className="rounded-2xl overflow-hidden surface-card-gold p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <figure className="lg:col-span-5 space-y-3">
              <button
                type="button"
                onClick={() => setCrestLightboxOpen(true)}
                aria-label={
                  language === 'es'
                    ? 'Ampliar insignia corporativa de alta perfumería'
                    : 'Inspect haute perfumery corporate crest in full resolution'
                }
                className="group relative block w-full aspect-square rounded-2xl overflow-hidden border border-[#D99A24]/60 bg-[#041330] shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#21A8F6]"
              >
                {!failedImages.hauteCrest ? (
                  <img
                    src={BRAND.media.hauteParfumerieCrest}
                    alt={
                      language === 'es'
                        ? 'Insignia corporativa oficial de alta perfumería de ELLOHIWM DIVINE MAISON con corona dorada, alas y frasco facetado con zafiro azul'
                        : 'Official ELLOHIWM DIVINE MAISON haute perfumery corporate crest featuring a golden crown, wings, and faceted crystal flacon with royal sapphire'
                    }
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, hauteCrest: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-corporate"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330]">
                    <span className="font-display text-lg text-[#FFD86A]">
                      ELLOHIWM DIVINE MAISON
                    </span>
                    <span className="text-xs text-[#C9CCD0] mt-1">
                      {language === 'es' ? 'Insignia de Alta Perfumería' : 'Haute Perfumery Crest'}
                    </span>
                  </div>
                )}

                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#041330]/90 border border-[#D99A24]/55 text-xs font-medium text-[#FFD86A] group-hover:bg-[#06489A] transition-corporate">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'es' ? 'Ampliar insignia' : 'Inspect crest'}</span>
                </span>
              </button>
              <figcaption className="text-xs text-[#536480] dark:text-[#C9CCD0] text-center">
                {language === 'es'
                  ? 'Sello oficial de la casa · ELLOHIWM DIVINE MAISON · Alta Perfumería'
                  : 'Official Maison Seal · ELLOHIWM DIVINE MAISON · Haute Perfumery'}
              </figcaption>
            </figure>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                  {language === 'es'
                    ? 'Insignia de Marca · ELLOHIWM DIVINE MAISON'
                    : 'Maison Hallmark · ELLOHIWM DIVINE MAISON'}
                </p>
                <h3
                  id="heading-insignia-perfumeria"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-tight"
                >
                  {language === 'es'
                    ? 'Insignia Corporativa de Alta Perfumería'
                    : 'Corporate Haute Perfumery Crest'}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                  {language === 'es'
                    ? 'El emblema heráldico de nuestra casa perfumista sintetiza el linaje de ELLOHIWM DIVINE MAISON: la corona imperial de excelencia artesanal, las alas doradas de proyección internacional, el frasco de cristal tallado con corazón de zafiro azul y la orla botánica de rosas y jazmín.'
                    : 'The heraldic emblem of our perfumery house captures the lineage of ELLOHIWM DIVINE MAISON: the imperial crown of artisanal mastery, golden wings of global vision, a faceted crystal flacon set with a royal sapphire centerpiece, and a botanical wreath of rose and jasmine.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-xl p-4 border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#F7F4E8]/75 dark:bg-[#041330]/75 space-y-1">
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                    01 · {language === 'es' ? 'Dirección' : 'Direction'}
                  </span>
                  <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    Clara de las Mercedes Hernandez Riverol
                  </p>
                  <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                    {language === 'es' ? 'Directora Parfums' : 'Director of Parfums'}
                  </p>
                </div>

                <div className="rounded-xl p-4 border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#F7F4E8]/75 dark:bg-[#041330]/75 space-y-1">
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                    02 · {language === 'es' ? 'Sello' : 'Hallmark'}
                  </span>
                  <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {language === 'es' ? 'Cristal y Zafiro Imperial' : 'Crystal & Imperial Sapphire'}
                  </p>
                  <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                    {language === 'es'
                      ? 'Acuñado en oro 24k y azul profundo'
                      : 'Struck in 24k gold and deep sapphire'}
                  </p>
                </div>

                <div className="rounded-xl p-4 border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#F7F4E8]/75 dark:bg-[#041330]/75 space-y-1">
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                    03 · {language === 'es' ? 'Botánica' : 'Botanicals'}
                  </span>
                  <p className="font-display text-sm font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {language === 'es' ? 'Laurel, Rosa y Jazmín' : 'Laurel, Rose & Jasmine'}
                  </p>
                  <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
                    {language === 'es'
                      ? 'Esencias nobles de autor'
                      : 'Noble signature botanicals'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/60 transition-corporate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                  <span>
                    {language === 'es'
                      ? 'Consultar sobre Divine Maison'
                      : 'Inquire about Divine Maison'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setCrestLightboxOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#061A40]/20 dark:border-[#D99A24]/40 hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#FFD86A] transition-corporate cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {language === 'es' ? 'Ver en alta resolución' : 'View full resolution'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Division Under Construction Modal (triggered when clicking any division) */}
      {constructionDivision && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="heading-division-construccion"
          onClick={() => setConstructionModalId(null)}
          className="fixed inset-0 z-50 bg-[#020A1A]/88 p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full rounded-2xl overflow-hidden border border-[#D99A24]/65 bg-[#FCFBF6] dark:bg-[#041330] shadow-2xl"
          >
            {/* Visual Banner of the Selected Division */}
            <div className="relative h-44 sm:h-52 w-full bg-[#041330] overflow-hidden border-b border-[#D99A24]/35">
              {!failedImages[`modal-${constructionDivision.id}`] ? (
                <img
                  src={BRAND.media[constructionDivision.imageKey]}
                  alt={
                    language === 'es'
                      ? constructionDivision.nameEs
                      : constructionDivision.nameEn
                  }
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [`modal-${constructionDivision.id}`]: true,
                    }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/50 to-[#041330]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#030E24]/95 via-[#030E24]/50 to-[#030E24]/20 pointer-events-none"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setConstructionModalId(null)}
                aria-label={language === 'es' ? 'Cerrar aviso' : 'Close notice'}
                className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#041330]/90 border border-[#D99A24]/45 text-[#F7F4E8] hover:bg-[#06489A] transition-corporate cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 space-y-1">
                <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD86A]">
                  {constructionDivision.index} · {constructionDivision.code} · {BRAND.officialDomain}
                </p>
                <h3
                  id="heading-division-construccion"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#F7F4E8] leading-tight"
                >
                  {language === 'es'
                    ? constructionDivision.nameEs
                    : constructionDivision.nameEn}
                </h3>
              </div>
            </div>

            {/* Under Construction Message & Actions */}
            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#06489A] border border-[#D99A24]/65 flex items-center justify-center shrink-0">
                  <Construction className="w-6 h-6 text-[#FFD86A]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-lg font-semibold text-[#061A40] dark:text-[#FFD86A]">
                    {language === 'es' ? 'Sección en construcción' : 'Section Under Construction'}
                  </p>
                  <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                    {language === 'es'
                      ? `Estamos construyendo el portal dedicado de ${constructionDivision.nameEs}. Muy pronto podrá explorar todos sus proyectos, experiencias y servicios oficiales en ${BRAND.officialDomain}.`
                      : `We are currently building the dedicated portal for ${constructionDivision.nameEn}. Soon you will be able to explore all of its official projects, experiences, and services on ${BRAND.officialDomain}.`}
                  </p>
                </div>
              </div>

              <div className="rounded-xl p-4 border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#EFECE0]/80 dark:bg-[#061A40]/70 space-y-1">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A5510] dark:text-[#FFD86A]">
                  {language === 'es'
                    ? constructionDivision.subtitleEs
                    : constructionDivision.subtitleEn}
                </p>
                <p className="font-display italic text-sm text-[#061A40] dark:text-[#F7F4E8]">
                  «
                  {language === 'es'
                    ? constructionDivision.mottoEs
                    : constructionDivision.mottoEn}
                  »
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setConstructionModalId(null)}
                  className="px-4 py-2.5 min-h-[42px] rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/25 hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
                >
                  {language === 'es' ? 'Ver resumen informativo' : 'View informative overview'}
                </button>
                <a
                  href="#contacto"
                  onClick={() => setConstructionModalId(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium border border-[#D99A24]/65 transition-corporate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FFD86A]" aria-hidden="true" />
                  <span>
                    {language === 'es' ? 'Contactar sobre esta división' : 'Inquire about this division'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Resolution Crest Lightbox Modal */}
      {crestLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            language === 'es'
              ? 'Insignia Corporativa de Alta Perfumería'
              : 'Corporate Haute Perfumery Crest'
          }
          onClick={() => setCrestLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#020A1A]/90 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden border border-[#D99A24]/60 bg-[#041330] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#D99A24]/25">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#FFD86A]">
                  ELLOHIWM DIVINE MAISON
                </p>
                <p className="font-display text-base font-semibold text-[#F7F4E8]">
                  {language === 'es'
                    ? 'Insignia Corporativa de Alta Perfumería'
                    : 'Corporate Haute Perfumery Crest'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCrestLightboxOpen(false)}
                aria-label={language === 'es' ? 'Cerrar visor' : 'Close viewer'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D99A24]/40 text-[#F7F4E8] hover:bg-[#06489A] transition-corporate cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[#030E24] flex items-center justify-center">
              <img
                src={BRAND.media.hauteParfumerieCrest}
                alt="ELLOHIWM DIVINE MAISON — Haute Perfumery Corporate Crest"
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain rounded-xl border border-[#D99A24]/35"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
