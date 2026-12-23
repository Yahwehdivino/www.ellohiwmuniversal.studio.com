import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

type ComplianceCategory = 'all' | 'quality' | 'wellness' | 'security' | 'ethics';

interface CertificationStandard {
  id: string;
  index: string;
  code: string;
  category: Exclude<ComplianceCategory, 'all'>;
  categoryLabelEs: string;
  categoryLabelEn: string;
  titleEs: string;
  titleEn: string;
  authorityEs: string;
  authorityEn: string;
  scopeEs: string;
  scopeEn: string;
  summaryEs: string;
  summaryEn: string;
  controlsEs: string[];
  controlsEn: string[];
  statusEs: string;
  statusEn: string;
}

const INTERNATIONAL_STANDARDS: CertificationStandard[] = [
  {
    id: 'iso-9001',
    index: '01',
    code: 'ISO 9001:2015',
    category: 'quality',
    categoryLabelEs: 'Calidad y Gestión',
    categoryLabelEn: 'Quality & Governance',
    titleEs: 'Sistema de Gestión de Calidad Corporativa',
    titleEn: 'Corporate Quality Management System',
    authorityEs: 'Organización Internacional de Normalización (ISO)',
    authorityEn: 'International Organization for Standardization (ISO)',
    scopeEs: 'Dirección Matriz · Seis Divisiones Corporativas',
    scopeEn: 'Parent Governance · Six Corporate Divisions',
    summaryEs:
      'Establece procesos documentados, trazabilidad operativa y ciclos de mejora continua para asegurar estándares consistentes de excelencia en cada división.',
    summaryEn:
      'Establishes documented processes, operational traceability, and continuous improvement cycles to ensure consistent excellence across every division.',
    controlsEs: [
      'Control documental y gestión estructurada de versiones institucionales',
      'Evaluación periódica de indicadores de calidad y satisfacción',
      'Supervisión directiva y protocolos de mejora operativa continua',
    ],
    controlsEn: [
      'Structured document governance and institutional version control',
      'Periodic quality and stakeholder satisfaction benchmarking',
      'Executive oversight and continuous operational improvement protocols',
    ],
    statusEs: 'Marco adoptado',
    statusEn: 'Adopted framework',
  },
  {
    id: 'iso-22716-ifra',
    index: '02',
    code: 'ISO 22716 · IFRA',
    category: 'wellness',
    categoryLabelEs: 'Perfumería y Bienestar',
    categoryLabelEn: 'Perfumery & Wellness',
    titleEs: 'Buenas Prácticas de Fabricación Cosmética y Perfumería',
    titleEn: 'Cosmetic GMP & International Fragrance Standards',
    authorityEs: 'ISO GMP Cosmético & Asociación Internacional de Fragancias (IFRA)',
    authorityEn: 'ISO Cosmetic GMP & International Fragrance Association (IFRA)',
    scopeEs: 'ELLOHIWM DIVINE MAISON · ELLOHIWM Universal Wellness',
    scopeEn: 'ELLOHIWM DIVINE MAISON · ELLOHIWM Universal Wellness',
    summaryEs:
      'Garantiza formulación segura, pureza botánica, trazabilidad de lotes y cumplimiento sanitario internacional en alta perfumería, aceites esenciales y autocuidado.',
    summaryEn:
      'Ensures safe formulation, botanical purity, batch traceability, and international health compliance across haute perfumery, essential oils, and self-care.',
    controlsEs: [
      'Alineación estricta con los estándares de seguridad olfativa IFRA',
      'Selección verificada de materias primas botánicas y control de pureza',
      'Etiquetado transparente de ingredientes y cumplimiento sanitario regional',
    ],
    controlsEn: [
      'Strict alignment with IFRA fragrance safety and dermal guidelines',
      'Verified botanical raw-material sourcing and purity verification',
      'Transparent ingredient disclosure and regional health compliance',
    ],
    statusEs: 'Estándar de formulación',
    statusEn: 'Formulation standard',
  },
  {
    id: 'iso-27001-gdpr',
    index: '03',
    code: 'ISO/IEC 27001 · RGPD',
    category: 'security',
    categoryLabelEs: 'Seguridad y Privacidad',
    categoryLabelEn: 'Security & Privacy',
    titleEs: 'Seguridad de la Información y Protección de Datos',
    titleEn: 'Information Security & Global Data Protection',
    authorityEs: 'ISO/IEC · Reglamento General de Protección de Datos (UE)',
    authorityEn: 'ISO/IEC · General Data Protection Regulation (EU)',
    scopeEs: 'ELLOHIWM EssenceTech · Ecosistema Digital Corporativo',
    scopeEn: 'ELLOHIWM EssenceTech · Corporate Digital Ecosystem',
    summaryEs:
      'Protege la confidencialidad, integridad y disponibilidad de la información corporativa y los datos de usuarios mediante arquitectura segura desde el diseño.',
    summaryEn:
      'Safeguards confidentiality, integrity, and availability of corporate records and user data through security-by-design architecture.',
    controlsEs: [
      'Autenticación verificada y control de acceso basado en roles (RBAC)',
      'Minimización de datos personales y comunicaciones cifradas HTTPS/TLS',
      'Reglas de seguridad auditables y separación estricta entre entorno público y privado',
    ],
    controlsEn: [
      'Verified authentication and strict role-based access control (RBAC)',
      'Personal data minimization and encrypted HTTPS/TLS communications',
      'Auditable security rules and strict isolation of public and private workspaces',
    ],
    statusEs: 'Controles activos',
    statusEn: 'Active controls',
  },
  {
    id: 'iso-14001',
    index: '04',
    code: 'ISO 14001:2015',
    category: 'ethics',
    categoryLabelEs: 'Ética y Sostenibilidad',
    categoryLabelEn: 'Ethics & Sustainability',
    titleEs: 'Gestión Ambiental y Custodia Planetaria',
    titleEn: 'Environmental Management & Planetary Stewardship',
    authorityEs: 'Organización Internacional de Normalización (ISO)',
    authorityEn: 'International Organization for Standardization (ISO)',
    scopeEs: 'Cadena de Suministro Global · Todas las Divisiones',
    scopeEn: 'Global Value Chain · All Corporate Divisions',
    summaryEs:
      'Integra criterios ambientales verificables en el diseño de empaques, el abastecimiento botánico consciente y la reducción responsable de la huella ecológica.',
    summaryEn:
      'Embeds verifiable environmental criteria across packaging design, conscious botanical sourcing, and responsible ecological footprint reduction.',
    controlsEs: [
      'Prioridad a materiales reciclables y diseño perdurable de baja huella',
      'Evaluación ambiental de proveedores y materias primas naturales',
      'Política corporativa de preservación de la biodiversidad terrestre',
    ],
    controlsEn: [
      'Priority on recyclable materials and low-footprint enduring packaging',
      'Environmental assessment of natural suppliers and botanical origins',
      'Corporate policy dedicated to terrestrial biodiversity stewardship',
    ],
    statusEs: 'Política vigente',
    statusEn: 'Active policy',
  },
  {
    id: 'iso-26000-un',
    index: '05',
    code: 'ISO 26000 · Pacto Global',
    category: 'ethics',
    categoryLabelEs: 'Ética y Sostenibilidad',
    categoryLabelEn: 'Ethics & Sustainability',
    titleEs: 'Responsabilidad Social y Transparencia Humanitaria',
    titleEn: 'Social Responsibility & Humanitarian Transparency',
    authorityEs: 'Guía ISO 26000 & Principios de Derechos Humanos de la ONU',
    authorityEn: 'ISO 26000 Guidance & UN Human Rights Principles',
    scopeEs: 'MARGARITA UNIVERSAL HOPE FOUNDATION · Consejo Directivo',
    scopeEn: 'MARGARITA UNIVERSAL HOPE FOUNDATION · Executive Council',
    summaryEs:
      'Rige el gobierno ético, la dignidad laboral, la rendición de cuentas financiera y la integridad absoluta de los programas sociales dirigidos a mujeres y niños.',
    summaryEn:
      'Governs ethical leadership, workplace dignity, financial accountability, and complete integrity across humanitarian programs for women and children.',
    controlsEs: [
      'Código ético corporativo vinculante y respeto irrestricto a los derechos humanos',
      'Transparencia administrativa y financiera en programas humanitarios',
      'Alianzas responsables con comunidades y organizaciones especializadas',
    ],
    controlsEn: [
      'Binding corporate ethics charter and unconditional human-rights respect',
      'Administrative and financial transparency across humanitarian programs',
      'Accountable partnerships with communities and specialized organizations',
    ],
    statusEs: 'Compromiso estatutario',
    statusEn: 'Charter commitment',
  },
  {
    id: 'wcag-22',
    index: '06',
    code: 'WCAG 2.2 AA / AAA',
    category: 'security',
    categoryLabelEs: 'Seguridad y Privacidad',
    categoryLabelEn: 'Security & Privacy',
    titleEs: 'Accesibilidad Web Universal e Inclusión Digital',
    titleEn: 'Universal Web Accessibility & Digital Inclusion',
    authorityEs: 'World Wide Web Consortium (W3C · WAI)',
    authorityEn: 'World Wide Web Consortium (W3C · WAI)',
    scopeEs: 'www.ellohiwmuniversal.studio.com · Interfaces Públicas y Privadas',
    scopeEn: 'www.ellohiwmuniversal.studio.com · Public & Private Digital Interfaces',
    summaryEs:
      'Asegura que cualquier persona pueda explorar la información corporativa sin barreras visuales, motoras o de dispositivo mediante diseño inclusivo nativo.',
    summaryEn:
      'Ensures every visitor can navigate corporate disclosures without visual, motor, or device barriers through native inclusive design.',
    controlsEs: [
      'Modo rápido de Alto Contraste optimizado para accesibilidad universal (AAA)',
      'Navegación completa por teclado, foco visible y estructura semántica ARIA',
      'Soporte bilingüe integrado (ES/EN) y respeto por movimiento reducido',
    ],
    controlsEn: [
      'Instant High-Contrast accessibility mode tuned for WCAG AAA legibility',
      'Full keyboard navigation, visible focus states, and ARIA landmarks',
      'Native bilingual support (ES/EN) and reduced-motion preference compliance',
    ],
    statusEs: 'Implementado en portal',
    statusEn: 'Implemented on portal',
  },
];

export function CertificationsSection() {
  const { language, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ComplianceCategory>('all');
  const [expandedId, setExpandedId] = useState<string>(INTERNATIONAL_STANDARDS[0].id);

  const filteredStandards = useMemo(() => {
    if (selectedCategory === 'all') return INTERNATIONAL_STANDARDS;
    return INTERNATIONAL_STANDARDS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const categories: { id: ComplianceCategory; label: string; count: number }[] = [
    {
      id: 'all',
      label: t('certifications.catAll'),
      count: INTERNATIONAL_STANDARDS.length,
    },
    {
      id: 'quality',
      label: t('certifications.catQuality'),
      count: INTERNATIONAL_STANDARDS.filter((s) => s.category === 'quality').length,
    },
    {
      id: 'wellness',
      label: t('certifications.catWellness'),
      count: INTERNATIONAL_STANDARDS.filter((s) => s.category === 'wellness').length,
    },
    {
      id: 'security',
      label: t('certifications.catSecurity'),
      count: INTERNATIONAL_STANDARDS.filter((s) => s.category === 'security').length,
    },
    {
      id: 'ethics',
      label: t('certifications.catEthics'),
      count: INTERNATIONAL_STANDARDS.filter((s) => s.category === 'ethics').length,
    },
  ];

  const metrics =
    language === 'es'
      ? [
          { value: '06', label: 'Marcos internacionales alineados' },
          { value: '06', label: 'Divisiones bajo gobierno ético' },
          { value: 'WCAG AAA', label: 'Accesibilidad de alto contraste' },
          { value: 'ES / EN', label: 'Transparencia documental bilingüe' },
        ]
      : [
          { value: '06', label: 'Aligned international frameworks' },
          { value: '06', label: 'Divisions under ethical governance' },
          { value: 'WCAG AAA', label: 'High-contrast accessibility' },
          { value: 'ES / EN', label: 'Bilingual institutional disclosure' },
        ];

  return (
    <section
      id="certificaciones"
      aria-labelledby="heading-certificaciones"
      className="py-16 lg:py-24 border-b border-[#061A40]/12 dark:border-[#D99A24]/20 section-veil scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('certifications.kicker')}
            </p>
            <h2
              id="heading-certificaciones"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-tight"
            >
              {t('certifications.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
              {t('certifications.subtitle')}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/10 dark:border-[#C9CCD0]/12"
            role="tablist"
            aria-label={t('certifications.filterAria')}
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-md transition-corporate whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#06489A] text-[#F7F4E8]'
                      : 'text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      active ? 'text-[#FFD86A]' : 'text-[#8A5510] dark:text-[#FFD86A]'
                    }`}
                  >
                    {String(cat.count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* International Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStandards.map((item) => {
            const isOpen = expandedId === item.id;
            const title = language === 'es' ? item.titleEs : item.titleEn;
            const categoryLabel =
              language === 'es' ? item.categoryLabelEs : item.categoryLabelEn;
            const authority = language === 'es' ? item.authorityEs : item.authorityEn;
            const scope = language === 'es' ? item.scopeEs : item.scopeEn;
            const summary = language === 'es' ? item.summaryEs : item.summaryEn;
            const controls = language === 'es' ? item.controlsEs : item.controlsEn;
            const status = language === 'es' ? item.statusEs : item.statusEn;
            const detailsId = `cert-details-${item.id}`;

            return (
              <article
                key={item.id}
                className={`rounded-2xl p-6 transition-corporate flex flex-col justify-between gap-5 ${
                  isOpen
                    ? 'surface-card-gold border-[#D99A24]/65'
                    : 'surface-card hover:border-[#D99A24]/55'
                }`}
              >
                <div className="space-y-4">
                  {/* Unboxed Standard Metadata Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#536480] dark:text-[#C9CCD0]">
                        <span className="font-mono-tabular font-semibold text-[#8A5510] dark:text-[#FFD86A]">
                          {item.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{categoryLabel}</span>
                      </div>
                      <p className="font-mono-tabular text-base font-semibold tracking-tight text-[#06489A] dark:text-[#FFD86A]">
                        {item.code}
                      </p>
                    </div>

                    <ShieldCheck
                      className="w-5 h-5 text-[#8A5510] dark:text-[#FFD86A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                      {summary}
                    </p>
                  </div>

                  {/* Scope & Reference Authority */}
                  <dl className="pt-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/20 space-y-2 text-xs">
                    <div>
                      <dt className="text-[#536480] dark:text-[#98A9C4]">
                        {t('certifications.scopeLabel')}
                      </dt>
                      <dd className="font-medium text-[#061A40] dark:text-[#F7F4E8] mt-0.5">
                        {scope}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#536480] dark:text-[#98A9C4]">
                        {t('certifications.authorityLabel')}
                      </dt>
                      <dd className="text-[#2B3D5E] dark:text-[#E2E6EE] mt-0.5">{authority}</dd>
                    </div>
                  </dl>

                  {/* Expandable Key Controls Checklist */}
                  {isOpen && (
                    <div
                      id={detailsId}
                      className="pt-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/20 space-y-2"
                    >
                      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
                        {t('certifications.controlsHeading')}
                      </p>
                      <ul className="space-y-2 text-xs leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                        {controls.map((control) => (
                          <li key={control} className="flex items-start gap-2">
                            <Check
                              className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{control}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Footer: Unboxed Status + Expand Toggle */}
                <div className="pt-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/20 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0]">
                    {status}
                  </span>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? t('certifications.hideControls')
                        : t('certifications.showControls')}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Institutional Trust Metrics & Compliance Dossier Request Strip */}
        <div className="rounded-2xl p-6 sm:p-8 surface-card-gold space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-[#061A40]/12 dark:border-[#D99A24]/25">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#061A40] dark:text-[#FFD86A]">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-3xl">
              <p className="font-display text-base sm:text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {t('certifications.dossierTitle')}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                {t('certifications.dossierBody')} · {BRAND.institutionalName} ({BRAND.officialDomain})
              </p>
            </div>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>{t('certifications.dossierCta')}</span>
              <ArrowRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
