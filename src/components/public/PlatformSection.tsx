import { useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink, Globe, Lock } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

interface FaqItem {
  id: string;
  questionEs: string;
  questionEn: string;
  answerEs: string;
  answerEn: string;
}

const INSTITUTIONAL_FAQS: FaqItem[] = [
  {
    id: 'who-we-are',
    questionEs: '¿Qué es JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION?',
    questionEn: 'What is JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION?',
    answerEs:
      'Es una corporación multidivisional internacional que integra alta perfumería y lujo, bienestar y autocuidado natural, tecnología centrada en las personas (EssenceTech), producción audiovisual, preservación del patrimonio y acción humanitaria bajo una misma filosofía de integridad, belleza y servicio a la humanidad.',
    answerEn:
      'An international multidivisional corporation uniting haute perfumery and luxury, natural wellness and self-care, human-centered technology (EssenceTech), audiovisual production, cultural heritage, and humanitarian outreach under one philosophy of integrity, beauty, and service to humanity.',
  },
  {
    id: 'six-divisions',
    questionEs: '¿Cómo están organizadas las seis divisiones corporativas?',
    questionEn: 'How are the six corporate divisions organized?',
    answerEs:
      'Cada división posee un enfoque especializado y liderazgo dedicado: ELLOHIWM DIVINE MAISON (alta perfumería y lujo), ELLOHIWM EssenceTech (tecnología e IA para el bienestar), ELLOHIWM Universal Wellness (aceites esenciales, infusiones y cuidado natural), MARGARITA UNIVERSAL HOPE FOUNDATION (acción social), ELLOHIWM Celestiar Studios (cine, música y cultura) y ELLOHIWM Aeterlum (legado y arquitectura).',
    answerEn:
      'Each division operates with specialized focus and dedicated leadership: ELLOHIWM DIVINE MAISON (haute perfumery & luxury), ELLOHIWM EssenceTech (wellness technology & AI), ELLOHIWM Universal Wellness (essential oils, botanicals & natural care), MARGARITA UNIVERSAL HOPE FOUNDATION (humanitarian mission), ELLOHIWM Celestiar Studios (film, music & culture), and ELLOHIWM Aeterlum (heritage & architecture).',
  },
  {
    id: 'foundation-miracles',
    questionEs: '¿Cuál es la labor de la Fundación Margarita Universal Hope?',
    questionEn: 'What is the mission of Margarita Universal Hope Foundation?',
    answerEs:
      'Conocida como la Fundación de los Milagros, brinda acompañamiento integral a mujeres y niños en procesos oncológicos y situaciones vulnerables: fisioterapia de rehabilitación, alimentación curativa, música, actividades recreativas con payasos, salón de belleza y pelucas, y excursiones de alegría.',
    answerEn:
      'Known as the Foundation of Miracles, it provides holistic accompaniment for women and children facing oncology care and vulnerability: rehabilitation physiotherapy, healing nutrition, live music, joyful clown programs, a dignity wig and beauty salon, and restorative nature excursions.',
  },
  {
    id: 'creations-inquiry',
    questionEs: '¿Cómo puedo obtener información sobre las creaciones de perfumería y bienestar?',
    questionEn: 'How can I inquire about haute perfumery and wellness creations?',
    answerEs:
      'Los espacios dedicados de ELLOHIWM DIVINE MAISON y ELLOHIWM Universal Wellness se encuentran actualmente en construcción. Puede solicitarnos información personalizada directamente a través del formulario institucional de contacto en esta página.',
    answerEn:
      'The dedicated portals for ELLOHIWM DIVINE MAISON and ELLOHIWM Universal Wellness are currently under construction. You may request personalized information directly through our institutional contact form on this page.',
  },
  {
    id: 'essencetech-ai',
    questionEs: '¿Qué ofrece el ecosistema ELLOHIWM EssenceTech?',
    questionEn: 'What does the ELLOHIWM EssenceTech ecosystem provide?',
    answerEs:
      'Desarrolla soluciones tecnológicas humanas orientadas al bienestar integral, incluyendo nuestra experiencia de visualización interactiva 3D del emblema oficial y el Asistente Virtual de Bienestar y Salud Integral disponible en la sección de Tecnología.',
    answerEn:
      'It develops human-centered wellness technology solutions, including our interactive 3D emblem inspection lab and the Virtual Holistic Health & Wellness Assistant available directly in the Technology section.',
  },
  {
    id: 'official-domain',
    questionEs: '¿Cuál es el dominio web oficial y cómo establecer alianzas institucionales?',
    questionEn: 'What is the official web domain and how can partners reach the corporation?',
    answerEs:
      'El portal informativo oficial está asociado al dominio www.ellohiwmuniversal.studio.com. Para prensa, colaboraciones comerciales, donaciones a la fundación o propuestas estratégicas, utilice el canal institucional de Contacto al final de esta página.',
    answerEn:
      'Our official informative web portal is associated with www.ellohiwmuniversal.studio.com. For press, commercial partnerships, foundation support, or strategic inquiries, please use the institutional Contact channel at the bottom of this page.',
  },
];

export function PlatformSection() {
  const { language, setView, setActiveModule, t } = useApp();
  const { isAuthenticated } = useAuth();
  const [openFaqId, setOpenFaqId] = useState<string>(INSTITUTIONAL_FAQS[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const handleOpenPrivatePortal = () => {
    setActiveModule('dashboard');
    setView(isAuthenticated ? 'admin' : 'login');
  };

  const quickFacts =
    language === 'es'
      ? [
          { label: 'Dominio oficial', value: BRAND.officialDomain },
          { label: 'Estructura corporativa', value: '6 divisiones integradas' },
          { label: 'Obra humanitaria', value: 'Fundación de los Milagros' },
          { label: 'Idiomas disponibles', value: 'Español e Inglés (ES / EN)' },
        ]
      : [
          { label: 'Official web domain', value: BRAND.officialDomain },
          { label: 'Corporate structure', value: '6 integrated divisions' },
          { label: 'Humanitarian arm', value: 'Foundation of Miracles' },
          { label: 'Available languages', value: 'Spanish & English (ES / EN)' },
        ];

  return (
    <section
      id="informacion"
      aria-labelledby="heading-informacion"
      className="py-16 lg:py-24 border-b border-[#061A40]/12 dark:border-[#D99A24]/20 section-veil-alt scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('platform.kicker')}
            </p>
            <h2
              id="heading-informacion"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8]"
            >
              {t('platform.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
              {t('platform.subtitle')}
            </p>
          </div>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>{language === 'es' ? 'Enviar una consulta' : 'Send an inquiry'}</span>
            <ArrowRight className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
          </a>
        </div>

        {/* 2-Column Editorial Informative Dossier + Interactive FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official Web Profile & Institutional Summary */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden surface-card-gold">
              <figure className="relative aspect-[16/10] w-full overflow-hidden bg-[#041330] border-b border-[#D99A24]/30">
                {!imgFailed ? (
                  <img
                    src={BRAND.media.divisionAeterlumHeritage}
                    alt={`${BRAND.institutionalName} — ${BRAND.officialDomain}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330]" />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#030E24]/90 via-[#030E24]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#FFD86A]">
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{BRAND.officialDomain}</span>
                  </span>
                  <p className="font-display text-base font-semibold text-[#F7F4E8]">
                    {BRAND.institutionalName}
                  </p>
                </figcaption>
              </figure>

              <div className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {language === 'es' ? 'Ficha Informativa Oficial' : 'Official Institutional Fact Sheet'}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#2B3D5E] dark:text-[#C9CCD0]">
                    {language === 'es'
                      ? 'Sitio web oficial de divulgación corporativa, consulta divisional y contacto directo con la dirección de JOURNEY ELLOHIWM®.'
                      : 'Official public website for corporate disclosure, divisional discovery, and direct contact with JOURNEY ELLOHIWM® leadership.'}
                  </p>
                </div>

                <dl className="divide-y divide-[#061A40]/10 dark:divide-[#C9CCD0]/12 text-sm">
                  {quickFacts.map((fact) => (
                    <div key={fact.label} className="py-3 flex items-baseline justify-between gap-4">
                      <dt className="text-xs text-[#536480] dark:text-[#98A9C4]">{fact.label}</dt>
                      <dd className="font-medium text-right text-[#061A40] dark:text-[#F7F4E8]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#061A40]/10 dark:border-[#D99A24]/20">
                  <a
                    href={BRAND.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline"
                  >
                    <span>{BRAND.officialUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleOpenPrivatePortal}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#FFD86A] transition-corporate cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('platform.launch')}</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Interactive Frequently Asked Questions Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {INSTITUTIONAL_FAQS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              const question = language === 'es' ? item.questionEs : item.questionEn;
              const answer = language === 'es' ? item.answerEs : item.answerEn;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <article
                  key={item.id}
                  className={`rounded-xl border transition-corporate ${
                    isOpen
                      ? 'surface-card-gold border-[#D99A24]/60'
                      : 'surface-card hover:border-[#D99A24]/45'
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-tabular text-xs font-semibold text-[#8A5510] dark:text-[#FFD86A] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base sm:text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8] leading-snug">
                          {question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8A5510] dark:text-[#FFD86A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-5 sm:px-6 pb-5 pt-0 pl-11 sm:pl-14"
                    >
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#2B3D5E] dark:text-[#E2E6EE]">
                        {answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
