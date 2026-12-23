import { BRAND } from './brand';
import {
  CorporateAboutContent,
  CorporateDocument,
  CorporateProject,
  CorporateService,
  UserNotification,
  UserProfile,
} from '../types';

export const DEMO_ABOUT_CONTENT: CorporateAboutContent = {
  missionEs:
    'Desarrollar productos, servicios, tecnologías y experiencias de excelencia que contribuyan al bienestar humano, integrando innovación, belleza, creatividad, conocimiento y responsabilidad social. ELLOHIWM UNIVERSAL ESSENCE tiene como misión transformar ideas con propósito en iniciativas empresariales capaces de generar valor económico, cultural y humano, promoviendo una cultura organizativa basada en la integridad, la compasión y el respeto por la vida.',
  missionEn:
    'To develop products, services, technologies, and experiences of excellence that contribute to human well-being, integrating innovation, beauty, creativity, knowledge, and social responsibility. ELLOHIWM UNIVERSAL ESSENCE transforms purposeful ideas into business initiatives capable of generating economic, cultural, and human value, fostering an organizational culture grounded in integrity, compassion, and respect for life.',
  visionEs:
    'Consolidar ELLOHIWM UNIVERSAL ESSENCE como una corporación internacional reconocida por su capacidad de integrar excelencia empresarial, innovación, creatividad y propósito humano. La organización aspira a desarrollar un conjunto de marcas y divisiones con identidad propia, capaces de alcanzar una presencia competitiva en sus respectivos sectores y contribuir positivamente a la sociedad. Su visión a largo plazo consiste en construir un legado institucional caracterizado por la calidad de sus creaciones, la solidez de su organización, la responsabilidad de sus decisiones y el impacto positivo de sus iniciativas.',
  visionEn:
    'To establish ELLOHIWM UNIVERSAL ESSENCE as an international corporation recognized for integrating business excellence, innovation, creativity, and human purpose. The organization aspires to build a portfolio of distinctive brands and divisions capable of competing in their respective sectors while contributing positively to society, forging an enduring legacy defined by quality, organizational solidity, responsible decisions, and meaningful impact.',
  valuesEs:
    'Integridad y transparencia · Responsabilidad financiera · Cumplimiento normativo · Protección de la propiedad intelectual · Calidad y excelencia operativa · Respeto a los derechos humanos · Responsabilidad ambiental · Innovación y mejora continua.',
  valuesEn:
    'Integrity and transparency · Financial responsibility · Regulatory compliance · Intellectual property protection · Operational quality and excellence · Respect for human rights · Environmental responsibility · Innovation and continuous improvement.',
  historyEs:
    'ELLOHIWM UNIVERSAL ESSENCE se concibe como una corporación multidivisional de proyección internacional que integra actividades comerciales, tecnológicas, creativas, de bienestar y humanitarias mediante una estructura organizativa orientada al desarrollo sostenible, la generación de valor y el servicio a la humanidad.',
  historyEn:
    'ELLOHIWM UNIVERSAL ESSENCE is conceived as an international multidivisional corporation integrating commercial, technological, creative, wellness, and humanitarian activities through an organizational structure dedicated to sustainable development, value creation, and service to humanity.',
  isDemo: false,
  updatedBy: 'institutional',
};

export interface DivisionProgramItem {
  nameEs: string;
  nameEn: string;
  detailEs?: string;
  detailEn?: string;
}

export interface DivisionTemplate {
  id: string;
  index: string;
  code: string;
  nameEs: string;
  nameEn: string;
  subtitleEs: string;
  subtitleEn: string;
  mottoEs: string;
  mottoEn: string;
  summaryEs: string;
  summaryEn: string;
  paragraphsEs: string[];
  paragraphsEn: string[];
  scopeHeadingEs: string;
  scopeHeadingEn: string;
  scopeEs: string[];
  scopeEn: string[];
  programs?: DivisionProgramItem[];
  noteEs?: string;
  noteEn?: string;
  imageKey: keyof typeof BRAND.media;
  accent: 'blue' | 'gold' | 'green' | 'silver';
}

export const CORPORATE_DIVISIONS: DivisionTemplate[] = [
  {
    id: 'divine-maison',
    index: '01',
    code: 'DIV-LUX',
    nameEs: 'ELLOHIWM DIVINE MAISON',
    nameEn: 'ELLOHIWM DIVINE MAISON',
    subtitleEs: 'División de Perfumería, Moda y Lujo',
    subtitleEn: 'Perfumery, Fashion & Luxury Division',
    mottoEs: 'La esencia divina hecha creación.',
    mottoEn: 'Divine essence made creation.',
    summaryEs:
      'División comercial líder de la corporación, especializada en el desarrollo de productos y experiencias vinculados a la perfumería de autor, la moda, los accesorios y el lujo contemporáneo.',
    summaryEn:
      'Flagship commercial division of the corporation specializing in author perfumery, designer fashion, accessories, and contemporary luxury experiences.',
    paragraphsEs: [
      'ELLOHIWM DIVINE MAISON constituye la división comercial líder de la corporación, especializada en el desarrollo de productos y experiencias vinculados a la perfumería de autor, la moda, los accesorios y el lujo contemporáneo.',
      'Su propuesta de valor integra diseño, calidad, creatividad e inspiración espiritual para desarrollar colecciones distintivas orientadas a un público que aprecia la exclusividad, la autenticidad y la excelencia.',
      'La división aspira a posicionarse como una casa de lujo internacional, reconocida por su identidad artística, la calidad de sus productos y una filosofía de belleza asociada al significado y al propósito.',
    ],
    paragraphsEn: [
      'ELLOHIWM DIVINE MAISON is the flagship commercial division of the corporation, dedicated to author perfumery, fashion, accessories, and contemporary luxury experiences.',
      'Its value proposition unites design, craftsmanship, creativity, and spiritual inspiration to create distinctive collections for audiences who value exclusivity, authenticity, and excellence.',
      'The division aspires to establish itself as an international luxury house recognized for artistic identity, enduring quality, and a philosophy of beauty anchored in meaning and purpose.',
    ],
    scopeHeadingEs: 'Áreas estratégicas',
    scopeHeadingEn: 'Strategic Areas',
    scopeEs: [
      'Alta perfumería y fragancias exclusivas',
      'Moda y colecciones de diseño',
      'Joyería y accesorios',
      'Experiencias sensoriales y servicios personalizados',
    ],
    scopeEn: [
      'Haute perfumery and exclusive fragrances',
      'Fashion and designer collections',
      'Jewelry and accessories',
      'Sensory experiences and bespoke services',
    ],
    imageKey: 'divisionDivineMaison',
    accent: 'gold',
  },
  {
    id: 'essencetech',
    index: '02',
    code: 'DIV-TECH',
    nameEs: 'ELLOHIWM EssenceTech',
    nameEn: 'ELLOHIWM EssenceTech',
    subtitleEs: 'División de Tecnología e Innovación',
    subtitleEn: 'Technology & Innovation Division',
    mottoEs: 'Inteligencia que ilumina. Tecnología que acompaña.',
    mottoEn: 'Intelligence that illuminates. Technology that accompanies.',
    summaryEs:
      'División orientada al desarrollo de soluciones tecnológicas aplicadas al bienestar, la experiencia digital y el desarrollo personal, priorizando la accesibilidad, la privacidad y la innovación centrada en el ser humano.',
    summaryEn:
      'Division dedicated to technology solutions for well-being, digital experience, and personal growth, prioritizing accessibility, privacy, and human-centered innovation.',
    paragraphsEs: [
      'ELLOHIWM EssenceTech es la división orientada al desarrollo de soluciones tecnológicas aplicadas al bienestar, la experiencia digital y el desarrollo personal.',
      'Su actividad contempla la integración de inteligencia artificial, aplicaciones, dispositivos inteligentes y plataformas digitales diseñadas para facilitar experiencias personalizadas y acompañar a las personas en sus objetivos de bienestar.',
      'La división promoverá una innovación centrada en el ser humano, priorizando la utilidad, la accesibilidad, la privacidad y el uso responsable de la tecnología.',
    ],
    paragraphsEn: [
      'ELLOHIWM EssenceTech focuses on developing technological solutions applied to well-being, digital experience, and personal development.',
      'Its scope encompasses artificial intelligence, applications, smart wearables, and digital platforms designed to deliver personalized experiences and support people in their well-being goals.',
      'The division advances human-centered innovation, prioritizing real utility, accessibility, privacy, and responsible technology governance.',
    ],
    scopeHeadingEs: 'Áreas estratégicas',
    scopeHeadingEn: 'Strategic Areas',
    scopeEs: [
      'Essence App',
      'Essence Band',
      'Inteligencia artificial aplicada al bienestar',
      'Plataformas y paneles digitales',
      'Herramientas de acompañamiento y desarrollo personal',
    ],
    scopeEn: [
      'Essence App',
      'Essence Band',
      'Artificial intelligence applied to well-being',
      'Digital platforms and administrative panels',
      'Personal guidance and development tools',
    ],
    imageKey: 'essenceTechWearable',
    accent: 'blue',
  },
  {
    id: 'universal-wellness',
    index: '03',
    code: 'DIV-WELL',
    nameEs: 'ELLOHIWM Universal Wellness',
    nameEn: 'ELLOHIWM Universal Wellness',
    subtitleEs: 'División de Bienestar y Autocuidado',
    subtitleEn: 'Wellness & Self-Care Division',
    mottoEs: 'La esencia de la vida, en armonía contigo.',
    mottoEn: 'The essence of life, in harmony with you.',
    summaryEs:
      'División especializada en productos y experiencias de bienestar integral y autocuidado, uniendo recursos naturales, innovación, seguridad y transparencia.',
    summaryEn:
      'Division specializing in holistic wellness and self-care products and experiences, uniting natural resources, innovation, safety, and ingredient transparency.',
    paragraphsEs: [
      'ELLOHIWM Universal Wellness es la división especializada en el desarrollo de productos y experiencias orientados al bienestar integral y al cuidado personal.',
      'Su filosofía combina el conocimiento de los recursos naturales, la innovación y una visión equilibrada del autocuidado, promoviendo hábitos que favorezcan una relación consciente entre cuerpo, mente y entorno.',
      'La división aspira a desarrollar una oferta diferenciada mediante criterios de calidad, seguridad, transparencia y responsabilidad en la selección de ingredientes y procesos de producción.',
    ],
    paragraphsEn: [
      'ELLOHIWM Universal Wellness specializes in developing products and experiences dedicated to holistic well-being and personal care.',
      'Its philosophy combines knowledge of natural resources, innovation, and a balanced vision of self-care, encouraging mindful harmony between body, mind, and environment.',
      'The division delivers a differentiated portfolio guided by quality, safety, transparency, and responsible sourcing across ingredients and production.',
    ],
    scopeHeadingEs: 'Áreas estratégicas',
    scopeHeadingEn: 'Strategic Areas',
    scopeEs: [
      'Productos naturales de autocuidado',
      'Aceites esenciales',
      'Suplementos y mezclas herbales',
      'Cuidado corporal',
      'Experiencias de bienestar integral',
    ],
    scopeEn: [
      'Natural self-care products',
      'Essential oils',
      'Supplements and herbal blends',
      'Body care',
      'Holistic wellness experiences',
    ],
    noteEs: 'Todas sus actividades deberán ajustarse a los requisitos sanitarios y regulatorios aplicables.',
    noteEn: 'All activities are carried out in full compliance with applicable health and regulatory requirements.',
    imageKey: 'divisionUniversalWellness',
    accent: 'green',
  },
  {
    id: 'margarita-hope',
    index: '04',
    code: 'DIV-HOPE',
    nameEs: 'MARGARITA UNIVERSAL HOPE FOUNDATION',
    nameEn: 'MARGARITA UNIVERSAL HOPE FOUNDATION',
    subtitleEs: 'División Humanitaria y de Impacto Social',
    subtitleEn: 'Humanitarian & Social Impact Division',
    mottoEs: 'Donde florece el amor, renace la esperanza.',
    mottoEn: 'Where love flourishes, hope is reborn.',
    summaryEs:
      'Dimensión humanitaria de ELLOHIWM UNIVERSAL ESSENCE orientada a la solidaridad, el acompañamiento y el apoyo a niños, mujeres y familias en situaciones de vulnerabilidad.',
    summaryEn:
      'The humanitarian pillar of ELLOHIWM UNIVERSAL ESSENCE dedicated to solidarity, accompaniment, and support for children, women, and families facing vulnerability.',
    paragraphsEs: [
      'MARGARITA UNIVERSAL HOPE FOUNDATION representa la dimensión humanitaria de ELLOHIWM UNIVERSAL ESSENCE.',
      'Su propósito es promover iniciativas de solidaridad, acompañamiento y apoyo dirigidas a niños, mujeres y familias que atraviesan situaciones de vulnerabilidad, enfermedad o dificultades personales y sociales.',
      'La fundación aspira a desarrollar programas que fortalezcan la dignidad humana, el acceso a recursos de apoyo y la colaboración con comunidades y organizaciones especializadas. Su actividad estará orientada por principios de compasión, transparencia, responsabilidad y respeto.',
    ],
    paragraphsEn: [
      'MARGARITA UNIVERSAL HOPE FOUNDATION represents the humanitarian dimension of ELLOHIWM UNIVERSAL ESSENCE.',
      'Its purpose is to advance solidarity, accompaniment, and support initiatives for children, women, and families experiencing vulnerability, illness, or personal and social hardship.',
      'The foundation develops programs that uphold human dignity, expand access to support resources, and partner with communities and specialized organizations under principles of compassion, transparency, accountability, and respect.',
    ],
    scopeHeadingEs: 'Programas institucionales',
    scopeHeadingEn: 'Institutional Programs',
    scopeEs: [
      'Hope Kids: iniciativas de acompañamiento y apoyo a la infancia',
      'Hope Women: programas de apoyo y fortalecimiento para mujeres',
      'Hope Angels: acompañamiento a personas y familias en circunstancias difíciles',
      'Hope Labs: proyectos de innovación y colaboración orientados al bienestar humano',
    ],
    scopeEn: [
      'Hope Kids: childhood accompaniment and support initiatives',
      'Hope Women: empowerment and support programs for women',
      'Hope Angels: support for individuals and families facing difficult circumstances',
      'Hope Labs: collaborative innovation projects focused on human well-being',
    ],
    programs: [
      {
        nameEs: 'Hope Kids',
        nameEn: 'Hope Kids',
        detailEs: 'Iniciativas de acompañamiento y apoyo a la infancia.',
        detailEn: 'Childhood accompaniment and support initiatives.',
      },
      {
        nameEs: 'Hope Women',
        nameEn: 'Hope Women',
        detailEs: 'Programas de apoyo y fortalecimiento para mujeres.',
        detailEn: 'Support and empowerment programs for women.',
      },
      {
        nameEs: 'Hope Angels',
        nameEn: 'Hope Angels',
        detailEs: 'Acompañamiento a personas y familias en circunstancias difíciles.',
        detailEn: 'Accompaniment for individuals and families in difficult circumstances.',
      },
      {
        nameEs: 'Hope Labs',
        nameEn: 'Hope Labs',
        detailEs: 'Proyectos de innovación y colaboración orientados al bienestar humano.',
        detailEn: 'Collaborative innovation initiatives oriented toward human well-being.',
      },
    ],
    noteEs:
      'La fundación deberá mantener una gestión administrativa y financiera adecuada a su naturaleza jurídica y a sus fines humanitarios.',
    noteEn:
      'The foundation maintains administrative and financial governance aligned with its legal framework and humanitarian mission.',
    imageKey: 'foundationBotanicalExcursion',
    accent: 'gold',
  },
  {
    id: 'celestiar-studios',
    index: '05',
    code: 'DIV-CINE',
    nameEs: 'ELLOHIWM CELESTIAR STUDIOS',
    nameEn: 'ELLOHIWM CELESTIAR STUDIOS',
    subtitleEs: 'División de Producción Audiovisual y Entretenimiento',
    subtitleEn: 'Audiovisual Production & Entertainment Division',
    mottoEs: 'Imaginamos universos. Creamos emociones.',
    mottoEn: 'We imagine universes. We create emotions.',
    summaryEs:
      'División dedicada al desarrollo de contenidos audiovisuales, proyectos de entretenimiento y experiencias creativas que unen narración, arte, diseño y tecnología.',
    summaryEn:
      'Division dedicated to audiovisual productions, entertainment projects, and creative experiences combining storytelling, art, design, and technology.',
    paragraphsEs: [
      'ELLOHIWM CELESTIAR STUDIOS constituye la división dedicada al desarrollo de contenidos audiovisuales, proyectos de entretenimiento y experiencias creativas.',
      'Su actividad integra narración, arte, diseño y tecnología para concebir producciones originales destinadas a públicos nacionales e internacionales.',
      'La división aspira a desarrollar un catálogo creativo propio, caracterizado por la calidad artística, la innovación narrativa y la transmisión de valores humanos universales.',
    ],
    paragraphsEn: [
      'ELLOHIWM CELESTIAR STUDIOS is dedicated to creating audiovisual works, entertainment properties, and immersive creative experiences.',
      'Its work integrates storytelling, art, design, and technology to produce original works for national and international audiences.',
      'The division builds a proprietary creative catalog distinguished by artistic quality, narrative innovation, and universal human values.',
    ],
    scopeHeadingEs: 'Áreas estratégicas',
    scopeHeadingEn: 'Strategic Areas',
    scopeEs: [
      'Producción cinematográfica',
      'Animación',
      'Videojuegos',
      'Contenidos digitales',
      'Producciones educativas y culturales',
      'Desarrollo de propiedad intelectual creativa',
    ],
    scopeEn: [
      'Film production',
      'Animation',
      'Video games',
      'Digital content',
      'Educational and cultural productions',
      'Creative intellectual property development',
    ],
    imageKey: 'divisionCelestiarStudios',
    accent: 'blue',
  },
  {
    id: 'aeterlum',
    index: '06',
    code: 'DIV-AET',
    nameEs: 'ELLOHIWM AETERLUM',
    nameEn: 'ELLOHIWM AETERLUM',
    subtitleEs: 'División de Identidad Espiritual y Patrimonio Cultural',
    subtitleEn: 'Spiritual Identity & Cultural Heritage Division',
    mottoEs: 'Una luz eterna. Un propósito universal.',
    mottoEn: 'An eternal light. A universal purpose.',
    summaryEs:
      'División responsable de preservar, desarrollar y comunicar el patrimonio filosófico, espiritual y cultural de ELLOHIWM UNIVERSAL ESSENCE y velar por la coherencia institucional entre divisiones.',
    summaryEn:
      'Division responsible for preserving, developing, and communicating the philosophical, spiritual, and cultural heritage of ELLOHIWM UNIVERSAL ESSENCE across all divisions.',
    paragraphsEs: [
      'ELLOHIWM AETERLUM es la división responsable de preservar, desarrollar y comunicar el patrimonio filosófico, espiritual y cultural de ELLOHIWM UNIVERSAL ESSENCE.',
      'Su propósito es promover la coherencia entre los principios fundacionales de la corporación y su expresión institucional, mediante iniciativas culturales, educativas y creativas.',
      'La división contribuirá a mantener una identidad compartida, basada en el respeto a la diversidad, la dignidad humana, la conciencia, la sabiduría y el servicio.',
    ],
    paragraphsEn: [
      'ELLOHIWM AETERLUM preserves, develops, and communicates the philosophical, spiritual, and cultural heritage of ELLOHIWM UNIVERSAL ESSENCE.',
      'Its mission is to uphold coherence between the corporation’s founding principles and its institutional expression through cultural, educational, and creative initiatives.',
      'The division fosters a shared identity rooted in respect for diversity, human dignity, awareness, wisdom, and service.',
    ],
    scopeHeadingEs: 'Áreas estratégicas',
    scopeHeadingEn: 'Strategic Areas',
    scopeEs: [
      'Identidad y filosofía institucional',
      'Patrimonio cultural y simbólico',
      'Contenidos educativos e inspiracionales',
      'Desarrollo de iniciativas culturales',
      'Preservación de los principios fundacionales',
      'Coherencia de identidad entre las divisiones',
    ],
    scopeEn: [
      'Institutional identity and philosophy',
      'Cultural and symbolic heritage',
      'Educational and inspirational content',
      'Cultural initiatives development',
      'Preservation of founding principles',
      'Identity coherence across divisions',
    ],
    imageKey: 'divisionAeterlumHeritage',
    accent: 'silver',
  },
];

export interface TechnologyProgram {
  id: string;
  index: string;
  nameEs: string;
  nameEn: string;
  categoryEs: string;
  categoryEn: string;
  descriptionEs: string;
  descriptionEn: string;
  capabilitiesEs: string[];
  capabilitiesEn: string[];
}

export const DEMO_TECHNOLOGY_PROGRAMS: TechnologyProgram[] = [
  {
    id: 'essence-app',
    index: '01',
    nameEs: 'Essence App',
    nameEn: 'Essence App',
    categoryEs: 'ELLOHIWM EssenceTech · Bienestar Digital',
    categoryEn: 'ELLOHIWM EssenceTech · Digital Wellness',
    descriptionEs:
      'Aplicación digital diseñada para facilitar experiencias personalizadas y acompañar a las personas en sus hábitos cotidianos, desarrollo personal y objetivos de bienestar integral.',
    descriptionEn:
      'Digital application designed to deliver personalized experiences and support individuals in their daily habits, personal growth, and holistic well-being goals.',
    capabilitiesEs: [
      'Acompañamiento personalizado',
      'Accesibilidad y privacidad por diseño',
      'Experiencia bilingüe ES/EN',
    ],
    capabilitiesEn: [
      'Personalized accompaniment',
      'Accessibility & privacy by design',
      'Bilingual ES/EN experience',
    ],
  },
  {
    id: 'essence-band',
    index: '02',
    nameEs: 'Essence Band & IA para el Bienestar',
    nameEn: 'Essence Band & Wellness AI',
    categoryEs: 'ELLOHIWM EssenceTech · Dispositivos e IA',
    categoryEn: 'ELLOHIWM EssenceTech · Smart Devices & AI',
    descriptionEs:
      'Integración de dispositivos inteligentes e inteligencia artificial centrada en el ser humano para acompañar el equilibrio entre cuerpo, mente y entorno con uso ético de los datos.',
    descriptionEn:
      'Integration of smart wearables and human-centered artificial intelligence supporting balance across body, mind, and environment with ethical data stewardship.',
    capabilitiesEs: [
      'Dispositivo inteligente Essence Band',
      'IA aplicada al bienestar',
      'Uso responsable de la tecnología',
    ],
    capabilitiesEn: [
      'Essence Band smart wearable',
      'AI applied to well-being',
      'Responsible technology governance',
    ],
  },
  {
    id: 'corporate-platforms',
    index: '03',
    nameEs: 'Plataformas y Paneles Digitales Corporativos',
    nameEn: 'Corporate Digital Platforms & Panels',
    categoryEs: 'ELLOHIWM EssenceTech · Arquitectura Modular',
    categoryEn: 'ELLOHIWM EssenceTech · Modular Architecture',
    descriptionEs:
      'Infraestructura modular que articula la gestión administrativa, el gobierno documental, las divisiones corporativas y la identidad visual de ELLOHIWM UNIVERSAL ESSENCE.',
    descriptionEn:
      'Modular digital infrastructure unifying administrative governance, document vaults, corporate divisions, and the visual identity of ELLOHIWM UNIVERSAL ESSENCE.',
    capabilitiesEs: [
      'Control de acceso por roles',
      'Registro modular extensible',
      'Estándares WCAG 2.2 AA',
    ],
    capabilitiesEn: [
      'Role-based access control',
      'Extensible module registry',
      'WCAG 2.2 AA standards',
    ],
  },
];

export const DEMO_SERVICES: CorporateService[] = [
  {
    id: 'srv-divine-maison',
    titleEs: 'Alta Perfumería, Moda y Experiencias de Lujo',
    titleEn: 'Haute Perfumery, Fashion & Luxury Experiences',
    descriptionEs:
      'Desarrollo de fragancias exclusivas de autor, colecciones de diseño, joyería, accesorios y experiencias sensoriales personalizadas bajo el sello de ELLOHIWM DIVINE MAISON.',
    descriptionEn:
      'Creation of exclusive author fragrances, designer collections, jewelry, accessories, and bespoke sensory experiences under ELLOHIWM DIVINE MAISON.',
    division: 'ELLOHIWM DIVINE MAISON',
    active: true,
    order: 1,
    isDemo: false,
    createdBy: 'institutional',
  },
  {
    id: 'srv-essencetech',
    titleEs: 'Soluciones Digitales, IA y Ecosistema Essence',
    titleEn: 'Digital Solutions, AI & Essence Ecosystem',
    descriptionEs:
      'Ingeniería de plataformas digitales, paneles corporativos, Essence App, Essence Band e inteligencia artificial aplicada al bienestar con prioridad en accesibilidad y privacidad.',
    descriptionEn:
      'Engineering of digital platforms, corporate panels, Essence App, Essence Band, and human-centered wellness AI focused on accessibility and privacy.',
    division: 'ELLOHIWM EssenceTech',
    active: true,
    order: 2,
    isDemo: false,
    createdBy: 'institutional',
  },
  {
    id: 'srv-wellness',
    titleEs: 'Bienestar Integral y Autocuidado Natural',
    titleEn: 'Holistic Wellness & Natural Self-Care',
    descriptionEs:
      'Productos naturales de autocuidado, aceites esenciales, suplementos, mezclas herbales y cuidado corporal elaborados con transparencia y estricto apego regulatorio.',
    descriptionEn:
      'Natural self-care products, essential oils, supplements, herbal blends, and body care crafted with ingredient transparency and full regulatory compliance.',
    division: 'ELLOHIWM Universal Wellness',
    active: true,
    order: 3,
    isDemo: false,
    createdBy: 'institutional',
  },
  {
    id: 'srv-hope',
    titleEs: 'Programas Humanitarios y Colaboración Social',
    titleEn: 'Humanitarian Programs & Social Collaboration',
    descriptionEs:
      'Articulación de iniciativas de apoyo a través de Hope Kids, Hope Women, Hope Angels y Hope Labs en colaboración con comunidades y organizaciones especializadas.',
    descriptionEn:
      'Delivery of solidarity and support initiatives through Hope Kids, Hope Women, Hope Angels, and Hope Labs in partnership with communities and specialized organizations.',
    division: 'MARGARITA UNIVERSAL HOPE FOUNDATION',
    active: true,
    order: 4,
    isDemo: false,
    createdBy: 'institutional',
  },
  {
    id: 'srv-celestiar',
    titleEs: 'Producción Audiovisual, Animación y Propiedad Intelectual',
    titleEn: 'Audiovisual Production, Animation & Creative IP',
    descriptionEs:
      'Concepción y producción de cine, animación, videojuegos, contenidos digitales y obras educativas y culturales con narrativa original y alcance internacional.',
    descriptionEn:
      'Creation and production of film, animation, video games, digital media, and educational cultural works with original storytelling and global reach.',
    division: 'ELLOHIWM CELESTIAR STUDIOS',
    active: true,
    order: 5,
    isDemo: false,
    createdBy: 'institutional',
  },
  {
    id: 'srv-aeterlum',
    titleEs: 'Patrimonio Cultural, Identidad y Coherencia Institucional',
    titleEn: 'Cultural Heritage, Identity & Institutional Coherence',
    descriptionEs:
      'Preservación del patrimonio filosófico y simbólico, desarrollo de contenidos educativos e inspiracionales y alineación de identidad entre todas las divisiones.',
    descriptionEn:
      'Preservation of philosophical and symbolic heritage, development of educational and inspirational content, and identity alignment across all divisions.',
    division: 'ELLOHIWM AETERLUM',
    active: true,
    order: 6,
    isDemo: false,
    createdBy: 'institutional',
  },
];

export interface ExecutiveCouncilSeat {
  id: string;
  index: string;
  leaderNameEs: string;
  leaderNameEn: string;
  seatEs: string;
  seatEn: string;
  scopeEs: string;
  scopeEn: string;
  mandateEs: string;
  mandateEn: string;
}

export const EXECUTIVE_COUNCIL_SEATS: ExecutiveCouncilSeat[] = [
  {
    id: 'ceo-president',
    index: '01',
    leaderNameEs: 'Journey Peña González',
    leaderNameEn: 'Journey Peña González',
    seatEs: 'Director CEO y Presidente',
    seatEn: 'CEO & President',
    scopeEs: 'ELLOHIWM UNIVERSAL ESSENCE · Dirección General',
    scopeEn: 'ELLOHIWM UNIVERSAL ESSENCE · Executive Office',
    mandateEs:
      'Lidera la dirección ejecutiva, la visión global y el propósito fundador de ELLOHIWM UNIVERSAL ESSENCE, coordinando estratégicamente el crecimiento y la coherencia de todas las divisiones corporativas.',
    mandateEn:
      'Leads the executive direction, global vision, and founding purpose of ELLOHIWM UNIVERSAL ESSENCE, strategically guiding growth and alignment across all corporate divisions.',
  },
  {
    id: 'vice-president',
    index: '02',
    leaderNameEs: 'Moraima González Riverol',
    leaderNameEn: 'Moraima González Riverol',
    seatEs: 'Vicepresidenta',
    seatEn: 'Vice President',
    scopeEs: 'Consejo Directivo · Coordinación Corporativa',
    scopeEn: 'Executive Council · Corporate Coordination',
    mandateEs:
      'Acompaña la conducción ejecutiva del corporativo, impulsa el gobierno institucional, la articulación entre divisiones y la consolidación de alianzas estratégicas internacionales.',
    mandateEn:
      'Supports corporate executive leadership, strengthens institutional governance, aligns cross-division operations, and fosters strategic international partnerships.',
  },
  {
    id: 'cfo-finance',
    index: '03',
    leaderNameEs: 'Jacqueline Hernández Fernández',
    leaderNameEn: 'Jacqueline Hernández Fernández',
    seatEs: 'Directora Financiera',
    seatEn: 'Chief Financial Officer (CFO)',
    scopeEs: 'Dirección Financiera · Auditoría y Transparencia',
    scopeEn: 'Financial Direction · Audit & Transparency',
    mandateEs:
      'Dirige la planificación financiera, el control presupuestario, la sostenibilidad económica y la transparencia contable tanto del corporativo como de la obra humanitaria.',
    mandateEn:
      'Directs financial planning, budget oversight, economic sustainability, and accounting transparency across both the corporation and its humanitarian work.',
  },
  {
    id: 'foundation-copresidents',
    index: '04',
    leaderNameEs: 'Margarita Riverol y Candelaria Riverol Castro',
    leaderNameEn: 'Margarita Riverol & Candelaria Riverol Castro',
    seatEs: 'Co-Presidentas de la Fundación',
    seatEn: 'Foundation Co-Presidents',
    scopeEs: 'MARGARITA UNIVERSAL HOPE FOUNDATION · Obra Humanitaria',
    scopeEn: 'MARGARITA UNIVERSAL HOPE FOUNDATION · Humanitarian Mission',
    mandateEs:
      'Encabezan la Fundación de los Milagros, guiando los programas de acompañamiento oncológico para mujeres y niños, rehabilitación, nutrición curativa, alegría, dignidad y esperanza.',
    mandateEn:
      'Lead the Foundation of Miracles, guiding oncology care programs for women and children, rehabilitation, restorative nutrition, joy, dignity, and hope.',
  },
  {
    id: 'cto-technology',
    index: '05',
    leaderNameEs: 'Ronalt González González',
    leaderNameEn: 'Ronalt González González',
    seatEs: 'Director Tecnológico',
    seatEn: 'Chief Technology Officer (CTO)',
    scopeEs: 'ELLOHIWM EssenceTech · Innovación Digital',
    scopeEn: 'ELLOHIWM EssenceTech · Digital Innovation',
    mandateEs:
      'Dirige la arquitectura tecnológica, la inteligencia artificial aplicada al bienestar, las plataformas digitales, Essence App y Essence Band bajo principios éticos y centrados en el ser humano.',
    mandateEn:
      'Directs technology architecture, human-centered wellness AI, digital platforms, Essence App, and Essence Band under strict ethical and privacy standards.',
  },
  {
    id: 'parfums-director',
    index: '06',
    leaderNameEs: 'Clara de las Mercedes Hernández Riverol',
    leaderNameEn: 'Clara de las Mercedes Hernández Riverol',
    seatEs: 'Directora de Perfumes (Parfums)',
    seatEn: 'Director of Perfumery (Parfums)',
    scopeEs: 'ELLOHIWM DIVINE MAISON · Alta Perfumería',
    scopeEn: 'ELLOHIWM DIVINE MAISON · Haute Parfumerie',
    mandateEs:
      'Lidera la dirección creativa y olfativa de la línea de alta perfumería y fragancias exclusivas de ELLOHIWM DIVINE MAISON, uniendo arte, distinción e inspiración espiritual.',
    mandateEn:
      'Leads the creative and olfactory direction of ELLOHIWM DIVINE MAISON haute parfumerie and signature fragrances, uniting artistry, distinction, and spiritual inspiration.',
  },
];

export type FoundationGalleryTopic =
  | 'excursions'
  | 'clowns-joy'
  | 'recreation'
  | 'dignity-care';

export interface GalleryPhotoItem {
  id: string;
  index: string;
  imageKey:
    | 'councilLeadership'
    | 'corporateWing'
    | 'heroArchitecture'
    | 'globalStrategy'
    | 'foundationRehab'
    | 'foundationClownsMusic'
    | 'foundationWomenSalon'
    | 'foundationExcursionMeals'
    | 'foundationBotanicalExcursion'
    | 'foundationClownMagic'
    | 'foundationArtCrafts'
    | 'foundationCoastalPicnic';
  titleEs: string;
  titleEn: string;
  categoryEs: string;
  categoryEn: string;
  captionEs: string;
  captionEn: string;
  frameTag?: string;
  topic?: FoundationGalleryTopic;
  audienceEs?: string;
  audienceEn?: string;
}

export const CORPORATE_PHOTO_SESSION: GalleryPhotoItem[] = [
  {
    id: 'corp-photo-1',
    index: '01',
    imageKey: 'councilLeadership',
    titleEs: 'Sesión del Consejo Directivo',
    titleEn: 'Executive Council Session',
    categoryEs: 'Dirección Ejecutiva · Junta Directiva',
    categoryEn: 'Executive Direction · Boardroom',
    captionEs:
      'Reunión de alto nivel del Consejo Directivo revisando la planificación estratégica, la coordinación de divisiones y las directrices de gobierno corporativo.',
    captionEn:
      'Executive Council leadership session reviewing strategic planning, cross-division coordination, and corporate governance standards.',
  },
  {
    id: 'corp-photo-2',
    index: '02',
    imageKey: 'corporateWing',
    titleEs: 'Atrio Corporativo y Ala Ejecutiva',
    titleEn: 'Corporate Atrium & Executive Wing',
    categoryEs: 'Infraestructura Institucional',
    categoryEn: 'Institutional Infrastructure',
    captionEs:
      'Espacios arquitectónicos de la corporación diseñados para articular equipos directivos, gobernanza jurídica y colaboración internacional.',
    captionEn:
      'Architectural corporate headquarters designed to connect executive leadership, legal governance, and international collaboration.',
  },
  {
    id: 'corp-photo-3',
    index: '03',
    imageKey: 'globalStrategy',
    titleEs: 'Sala de Estrategia y Planificación',
    titleEn: 'Strategy & Planning Boardroom',
    categoryEs: 'Dirección Corporativa',
    categoryEn: 'Corporate Direction',
    captionEs:
      'Entorno ejecutivo donde se consolidan las decisiones financieras, alianzas globales y seguimiento de impacto de cada división.',
    captionEn:
      'Executive environment where financial oversight, global partnerships, and division impact reviews are conducted.',
  },
  {
    id: 'corp-photo-4',
    index: '04',
    imageKey: 'heroArchitecture',
    titleEs: 'Sede Matriz Universal Essence',
    titleEn: 'Universal Essence Headquarters',
    categoryEs: 'Arquitectura Corporativa',
    categoryEn: 'Corporate Architecture',
    captionEs:
      'Fachada institucional de referencia concebida bajo los valores de solidez, claridad estética y proyección internacional.',
    captionEn:
      'Institutional reference headquarters conceived around structural solidity, aesthetic clarity, and global presence.',
  },
];

export interface FoundationCarePillar {
  index: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
}

export const FOUNDATION_HOLISTIC_PILLARS: FoundationCarePillar[] = [
  {
    index: '01',
    titleEs: 'Comidas Curativas para la Recuperación',
    titleEn: 'Healing Nutrition & Restorative Meals',
    descriptionEs:
      'Menús saludables, frescos y nutritivos diseñados como complemento curativo para fortalecer el organismo y apoyar el bienestar físico.',
    descriptionEn:
      'Wholesome, fresh, nutrient-rich meals crafted as restorative nourishment to strengthen the body and support holistic well-being.',
  },
  {
    index: '02',
    titleEs: 'Payasos, Música en Vivo y Terapia de Risa',
    titleEn: 'Clowns, Live Music & Laughter Therapy',
    descriptionEs:
      'Jornadas con payasos, músicos en vivo y actividades recreativas para regalar horas de alegría, cantos y carcajadas que reconfortan el corazón.',
    descriptionEn:
      'Heartwarming gatherings with cheerful clowns, live acoustic musicians, and joyful activities bringing laughter, song, and comfort.',
  },
  {
    index: '03',
    titleEs: 'Salón de Dignidad: Pelucas, Peluquería, Manicure y Pedicure',
    titleEn: 'Dignity Salon: Wigs, Haircare, Manicure & Pedicure',
    descriptionEs:
      'Espacio especial para mujeres con pelucas naturales, junto a peluqueros profesionales, manicure y pedicure para que disfruten horas de cuidado, belleza y renovación.',
    descriptionEn:
      'A dedicated sanctuary for women featuring natural wigs alongside caring hairstylists, manicures, and pedicures so they can enjoy hours of care, beauty, and renewal.',
  },
  {
    index: '04',
    titleEs: 'Excursiones y Muro Fotográfico de los Milagros',
    titleEn: 'Nature Excursions & Framed Wall of Miracles',
    descriptionEs:
      'Salidas recreativas al aire libre y sesiones de fotografías que se enmarcan y colocan en las paredes de la fundación como testimonio vivo de esperanza y vida.',
    descriptionEn:
      'Outdoor nature excursions and portrait sessions framed and hung along the foundation walls as living testimony of hope, joy, and restored life.',
  },
];

export const FOUNDATION_MIRACLE_GALLERY: GalleryPhotoItem[] = [
  {
    id: 'found-photo-1',
    index: '01',
    imageKey: 'foundationBotanicalExcursion',
    frameTag: 'Muro · Sala 01',
    topic: 'excursions',
    audienceEs: 'Mujeres y Niños · Hope Kids & Women',
    audienceEn: 'Women & Children · Hope Kids & Women',
    titleEs: 'Excursión al Jardín Botánico y Mariposario',
    titleEn: 'Botanical Garden & Butterfly Excursion',
    categoryEs: 'Excursiones al Aire Libre',
    categoryEn: 'Outdoor Excursions',
    captionEs:
      'Madres y niños recorren senderos rodeados de flores y mariposas en nuestras excursiones terapéuticas, respirando aire puro y coleccionando sonrisas inolvidables.',
    captionEn:
      'Mothers and children stroll along sunlit flower pathways and butterfly gardens on our therapeutic excursions, breathing fresh air and gathering joyful memories.',
  },
  {
    id: 'found-photo-2',
    index: '02',
    imageKey: 'foundationClownMagic',
    frameTag: 'Muro · Sala 02',
    topic: 'clowns-joy',
    audienceEs: 'Niños y Madres · Terapia de Risa',
    audienceEn: 'Children & Mothers · Laughter Therapy',
    titleEs: 'Show de Payasos, Globos y Magia de Sonrisas',
    titleEn: 'Clowns, Balloon Art & Laughter Show',
    categoryEs: 'Payasos y Momentos de Alegría',
    categoryEn: 'Clowns & Moments of Joy',
    captionEs:
      'Nuestros payasos llenan los patios de juegos, flores de globos y cintas de colores para hacer reír a carcajadas a cada niño y regalar alivio a sus familias.',
    captionEn:
      'Our joyful clowns fill the courtyards with balloon flowers, colorful ribbons, and playful magic to spark heartfelt laughter for every child and parent.',
  },
  {
    id: 'found-photo-3',
    index: '03',
    imageKey: 'foundationArtCrafts',
    frameTag: 'Muro · Sala 03',
    topic: 'recreation',
    audienceEs: 'Talleres Creativos · Mujeres y Niños',
    audienceEn: 'Creative Workshops · Women & Children',
    titleEs: 'Taller de Pintura, Guirnaldas y Recreación',
    titleEn: 'Painting, Garlands & Recreation Workshop',
    categoryEs: 'Actividades Recreativas',
    categoryEn: 'Recreational Activities',
    captionEs:
      'En el pabellón recreativo compartimos lienzos, pinceles, guirnaldas y manualidades festivas para estimular la creatividad y olvidar durante horas cualquier preocupación.',
    captionEn:
      'Inside the sunlit recreation pavilion, women and children paint bright canvases and craft festive garlands, lifting spirits through shared creativity.',
  },
  {
    id: 'found-photo-4',
    index: '04',
    imageKey: 'foundationCoastalPicnic',
    frameTag: 'Muro · Sala 04',
    topic: 'excursions',
    audienceEs: 'Comunidad · Paseo junto al Lago',
    audienceEn: 'Community · Lakeside Gathering',
    titleEs: 'Picnic en el Lago con Música y Frutas Curativas',
    titleEn: 'Lakeside Excursion Picnic & Acoustic Music',
    categoryEs: 'Excursiones y Convivencia',
    categoryEn: 'Excursions & Fellowship',
    captionEs:
      'Tardes de excursión junto al lago con guitarra en vivo, cantos compartidos y bandejas de frutas y alimentos curativos celebrando la vida en comunidad.',
    captionEn:
      'Golden-hour lakeside outings with live acoustic guitar, communal singing, and abundant restorative fruit platters celebrating life together.',
  },
  {
    id: 'found-photo-5',
    index: '05',
    imageKey: 'foundationClownsMusic',
    frameTag: 'Muro · Sala 05',
    topic: 'clowns-joy',
    audienceEs: 'Hope Kids & Angels · Jardín Central',
    audienceEn: 'Hope Kids & Angels · Courtyard',
    titleEs: 'Payasos, Músicos en Vivo y Fiesta en el Patio',
    titleEn: 'Clowns, Live Musicians & Courtyard Celebration',
    categoryEs: 'Payasos y Momentos de Alegría',
    categoryEn: 'Clowns & Moments of Joy',
    captionEs:
      'Músicos y payasos unen melodías alegres, bailes suaves y juegos participativos para llenar de esperanza y entusiasmo cada jornada en la fundación.',
    captionEn:
      'Musicians and clowns blend cheerful live melodies, gentle dancing, and playful games to fill every foundation gathering with warmth and hope.',
  },
  {
    id: 'found-photo-6',
    index: '06',
    imageKey: 'foundationRehab',
    frameTag: 'Muro · Sala 06',
    topic: 'recreation',
    audienceEs: 'Rehabilitación Activa · Post-Tratamiento',
    audienceEn: 'Active Rehab · Post-Treatment',
    titleEs: 'Fisioterapia y Rehabilitación con Sonrisas',
    titleEn: 'Physiotherapy & Rehabilitation with Smiles',
    categoryEs: 'Actividades Recreativas y Salud',
    categoryEn: 'Recreational & Rehab Care',
    captionEs:
      'Después de su tratamiento, niños y mujeres participan en sesiones de fisioterapia asistida rodeados de luz natural, juegos motrices y cariño para recuperar su vitalidad.',
    captionEn:
      'After treatment, children and women take part in guided physiotherapy bathed in natural light, playful movement, and encouragement to regain vitality.',
  },
  {
    id: 'found-photo-7',
    index: '07',
    imageKey: 'foundationWomenSalon',
    frameTag: 'Muro · Sala 07',
    topic: 'dignity-care',
    audienceEs: 'Hope Women · Pelucas y Belleza',
    audienceEn: 'Hope Women · Wigs & Beauty',
    titleEs: 'Salón de Pelucas, Peluquería, Manicure y Pedicure',
    titleEn: 'Wigs, Haircare, Manicure & Pedicure Sanctuary',
    categoryEs: 'Mujeres y Dignidad',
    categoryEn: 'Women & Dignity Care',
    captionEs:
      'Un refugio de amor propio donde nuestras pacientes reciben pelucas adaptadas, peluquería profesional, manicure y pedicure para olvidar por unas horas la enfermedad.',
    captionEn:
      'A sanctuary of self-care where women receive natural wigs, dedicated hairstyling, manicures, and pedicures to rest from illness and feel renewed.',
  },
  {
    id: 'found-photo-8',
    index: '08',
    imageKey: 'foundationExcursionMeals',
    frameTag: 'Muro · Sala 08',
    topic: 'excursions',
    audienceEs: 'Nutrición Curativa · Paseo Campestre',
    audienceEn: 'Healing Nutrition · Country Outing',
    titleEs: 'Mesas Campestres y Comidas Curativas',
    titleEn: 'Countryside Tables & Healing Meals',
    categoryEs: 'Excursiones y Nutrición',
    categoryEn: 'Excursions & Healing Nutrition',
    captionEs:
      'Salidas campestres y mesas compartidas con alimentación curativa y natural diseñada para fortalecer la salud mientras se celebran recuerdos que inmortalizamos en nuestras paredes.',
    captionEn:
      'Countryside outings and shared tables of nourishing healing meals strengthening recovery while creating treasured memories framed on our foundation walls.',
  },
];

export const DEMO_PROJECTS: CorporateProject[] = [
  {
    id: 'demo-prj-1',
    name: 'Ecosistema Essence App & Essence Band (Demostración)',
    code: 'EUE-TECH-01',
    division: 'ELLOHIWM EssenceTech',
    description:
      'Arquitectura digital y experiencia personalizada de bienestar con enfoque en privacidad y accesibilidad.',
    status: 'active',
    progress: 75,
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
  {
    id: 'demo-prj-2',
    name: 'Colección Inaugural de Alta Perfumería (Demostración)',
    code: 'EUE-LUX-02',
    division: 'ELLOHIWM DIVINE MAISON',
    description:
      'Definición creativa, identidad sensorial y estándares de excelencia para la línea inaugural de fragancias de autor.',
    status: 'review',
    progress: 88,
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
  {
    id: 'demo-prj-3',
    name: 'Marco de Programas Hope Kids & Hope Women (Demostración)',
    code: 'EUE-HOPE-03',
    division: 'MARGARITA UNIVERSAL HOPE FOUNDATION',
    description:
      'Estructuración de protocolos de acompañamiento comunitario, transparencia financiera y alianzas solidarias.',
    status: 'planning',
    progress: 45,
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
];

export const DEMO_DOCUMENTS: CorporateDocument[] = [
  {
    id: 'demo-doc-1',
    title: 'Identidad y Estructura Institucional Corporativa (Referencia)',
    category: 'governance',
    summary:
      'Documento marco de misión, visión, seis divisiones corporativas, principios de gobierno y declaración de propósito.',
    referenceUrl: 'https://example.org/ellohiwm/identidad-institucional',
    version: '1.0',
    accessLevel: 'public',
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
  {
    id: 'demo-doc-2',
    title: 'Normas de Preservación del Emblema Oficial (Referencia)',
    category: 'branding',
    summary:
      'Directrices de ELLOHIWM AETERLUM para resguardar las proporciones, colores y simbología del emblema oficial.',
    referenceUrl: 'https://example.org/ellohiwm/patrimonio-simbolico',
    version: '1.0',
    accessLevel: 'public',
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
  {
    id: 'demo-doc-3',
    title: 'Principios de Gobierno Corporativo y Cumplimiento (Referencia)',
    category: 'legal',
    summary:
      'Lineamientos de integridad, responsabilidad financiera, protección de propiedad intelectual y cumplimiento normativo.',
    referenceUrl: 'https://example.org/ellohiwm/gobierno-corporativo',
    version: '1.0',
    accessLevel: 'confidential',
    ownerId: 'demo-admin',
    ownerName: 'Administración Demo',
    isDemo: true,
  },
];

export const DEMO_USERS: UserProfile[] = [
  {
    uid: 'demo-admin',
    displayName: 'Dirección Corporativa (Demo)',
    email: 'demo.admin@example.org',
    role: 'admin',
    department: 'Dirección Institucional',
    status: 'active',
    language: 'es',
  },
  {
    uid: 'demo-editor',
    displayName: 'Patrimonio e Identidad (Demo)',
    email: 'demo.editor@example.org',
    role: 'editor',
    department: 'ELLOHIWM AETERLUM',
    status: 'active',
    language: 'es',
  },
  {
    uid: 'demo-member',
    displayName: 'Ingeniería EssenceTech (Demo)',
    email: 'demo.member@example.org',
    role: 'member',
    department: 'ELLOHIWM EssenceTech',
    status: 'active',
    language: 'en',
  },
];

export const DEMO_NOTIFICATIONS: UserNotification[] = [
  {
    id: 'demo-ntf-1',
    recipientId: 'demo-admin',
    titleEs: 'Estructura institucional de 6 divisiones publicada',
    titleEn: '6-division institutional charter published',
    messageEs:
      'La identidad corporativa, la misión, la visión, los principios de gobierno y las seis divisiones oficiales están integrados en la plataforma.',
    messageEn:
      'Corporate identity, mission, vision, governance principles, and all six official divisions are integrated across the platform.',
    type: 'update',
    read: false,
    isDemo: true,
  },
  {
    id: 'demo-ntf-2',
    recipientId: 'demo-admin',
    titleEs: 'Estructura de seguridad inicializada',
    titleEn: 'Security architecture initialized',
    messageEs:
      'Inicie sesión con Google para activar la persistencia en la nube y el control de roles sobre sus registros.',
    messageEn:
      'Sign in with Google to activate cloud persistence and role-based access control over your records.',
    type: 'security',
    read: false,
    isDemo: true,
  },
];

export type CreationDivisionId = 'divine-maison' | 'universal-wellness';

export type CreationCategoryId =
  | 'haute-parfumerie'
  | 'sensory-luxury'
  | 'essential-oils'
  | 'herbal-blends'
  | 'body-care';

export type CreationProfileId =
  | 'amber-spice'
  | 'floral-aquatic'
  | 'woody-resin'
  | 'botanical-calm'
  | 'citrus-vitality';

export interface SignatureCreationItem {
  id: string;
  index: string;
  divisionId: CreationDivisionId;
  divisionLabel: string;
  categoryId: CreationCategoryId;
  categoryEs: string;
  categoryEn: string;
  profileId: CreationProfileId;
  profileEs: string;
  profileEn: string;
  nameEs: string;
  nameEn: string;
  formatEs: string;
  formatEn: string;
  summaryEs: string;
  summaryEn: string;
  storyEs: string;
  storyEn: string;
  notesOrLayers: {
    labelEs: string;
    labelEn: string;
    valueEs: string;
    valueEn: string;
  }[];
  craftNoteEs: string;
  craftNoteEn: string;
  imageKey: keyof typeof BRAND.media;
}

export const SIGNATURE_CREATIONS_CATALOG: SignatureCreationItem[] = [
  {
    id: 'lumiere-dor-extrait',
    index: '01',
    divisionId: 'divine-maison',
    divisionLabel: 'ELLOHIWM DIVINE MAISON',
    categoryId: 'haute-parfumerie',
    categoryEs: 'Alta Perfumería',
    categoryEn: 'Haute Perfumery',
    profileId: 'amber-spice',
    profileEs: 'Ámbar y especias',
    profileEn: 'Amber & Spices',
    nameEs: 'Lumière d’Or · Extrait de Parfum',
    nameEn: 'Lumière d’Or · Extrait de Parfum',
    formatEs: '100 ml · Extrait de Parfum (32%)',
    formatEn: '100 ml · Extrait de Parfum (32%)',
    summaryEs:
      'Azafrán dorado, rosa damascena y ámbar solar en frasco de cristal facetado con tapón escultórico dorado.',
    summaryEn:
      'Golden saffron, Damask rose, and solar amber housed in a faceted crystal flacon with a sculptural brushed-gold cap.',
    storyEs:
      'Concebida como la fragancia insignia de ELLOHIWM DIVINE MAISON, Lumière d’Or celebra la calidez de la luz interior a través de una maceración lenta de especias nobles y resinas doradas.',
    storyEn:
      'Conceived as the signature fragrance of ELLOHIWM DIVINE MAISON, Lumière d’Or celebrates radiant inner warmth through slow maceration of noble spices and golden resins.',
    notesOrLayers: [
      {
        labelEs: 'Notas de salida',
        labelEn: 'Top notes',
        valueEs: 'Azafrán imperial, bergamota de Calabria, mandarina dorada',
        valueEn: 'Imperial saffron, Calabrian bergamot, golden mandarin',
      },
      {
        labelEs: 'Notas de corazón',
        labelEn: 'Heart notes',
        valueEs: 'Rosa damascena, flor de azahar, iris florentino',
        valueEn: 'Damask rose, orange blossom, Florentine iris',
      },
      {
        labelEs: 'Notas de fondo',
        labelEn: 'Base notes',
        valueEs: 'Ámbar gris botánico, sándalo de Mysore, vainilla de Madagascar',
        valueEn: 'Botanical amber, Mysore sandalwood, Madagascar vanilla',
      },
    ],
    craftNoteEs: 'Edición de alta perfumería de autor · Dirección creativa de Perfumería ELLOHIWM.',
    craftNoteEn: 'Author haute perfumery edition · ELLOHIWM Perfumery Creative Direction.',
    imageKey: 'creationParfumLumiere',
  },
  {
    id: 'zafiro-celeste-edp',
    index: '02',
    divisionId: 'divine-maison',
    divisionLabel: 'ELLOHIWM DIVINE MAISON',
    categoryId: 'haute-parfumerie',
    categoryEs: 'Alta Perfumería',
    categoryEn: 'Haute Perfumery',
    profileId: 'floral-aquatic',
    profileEs: 'Floral y acuático',
    profileEn: 'Floral & Aquatic',
    nameEs: 'Zafiro Celeste · Eau de Parfum',
    nameEn: 'Zafiro Celeste · Eau de Parfum',
    formatEs: '100 ml · Eau de Parfum',
    formatEn: '100 ml · Eau de Parfum',
    summaryEs:
      'Jazmín blanco de Grasse, brisa mineral oceánica y neroli luminoso en cristal tallado azul zafiro.',
    summaryEn:
      'White Grasse jasmine, mineral ocean mist, and luminous neroli in sapphire-blue architectural crystal.',
    storyEs:
      'Inspirada en la serenidad del horizonte marino y el azul imperial de la corporación, Zafiro Celeste aporta frescura cristalina y elegancia contemporánea de larga estela.',
    storyEn:
      'Inspired by serene ocean horizons and the corporation’s imperial sapphire tone, Zafiro Celeste delivers crystalline freshness and poised contemporary elegance.',
    notesOrLayers: [
      {
        labelEs: 'Notas de salida',
        labelEn: 'Top notes',
        valueEs: 'Neroli blanco, limón de Amalfi, acorde mineral marino',
        valueEn: 'White neroli, Amalfi lemon, marine mineral accord',
      },
      {
        labelEs: 'Notas de corazón',
        labelEn: 'Heart notes',
        valueEs: 'Jazmín sambac, magnolia alba, té blanco',
        valueEn: 'Jasmine sambac, white magnolia, white tea',
      },
      {
        labelEs: 'Notas de fondo',
        labelEn: 'Base notes',
        valueEs: 'Cedro blanco, almizcle limpio, vetiver suave',
        valueEn: 'White cedar, clean musk, soft vetiver',
      },
    ],
    craftNoteEs: 'Frasco recargable en cristal teñido zafiro con collarín dorado.',
    craftNoteEn: 'Refillable sapphire-tinted crystal flacon with champagne-gold collar.',
    imageKey: 'creationParfumCeleste',
  },
  {
    id: 'souverain-oud-incienso',
    index: '03',
    divisionId: 'divine-maison',
    divisionLabel: 'ELLOHIWM DIVINE MAISON',
    categoryId: 'haute-parfumerie',
    categoryEs: 'Alta Perfumería',
    categoryEn: 'Haute Perfumery',
    profileId: 'woody-resin',
    profileEs: 'Maderas y resinas',
    profileEn: 'Woods & Resins',
    nameEs: 'Souverain Oud & Incienso',
    nameEn: 'Souverain Oud & Frankincense',
    formatEs: '75 ml · Elixir Nocturno',
    formatEn: '75 ml · Nocturnal Elixir',
    summaryEs:
      'Oud ahumado, incienso sagrado de Omán y cuero aterciopelado en frasco obsidiana con engaste oro imperial.',
    summaryEn:
      'Smoked oud wood, sacred Omani frankincense, and velvety suede in smoked obsidian glass with imperial gold trim.',
    storyEs:
      'Una composición majestuosa que entrelaza resinas milenarias y maderas nobles para veladas de gala y colecciones privadas de alta distinción.',
    storyEn:
      'A stately composition intertwining ancient resins and noble woods for formal evenings and private luxury collections.',
    notesOrLayers: [
      {
        labelEs: 'Notas de salida',
        labelEn: 'Top notes',
        valueEs: 'Cardamomo verde, pimienta rosa, incienso sacra',
        valueEn: 'Green cardamom, pink pepper, sacred frankincense',
      },
      {
        labelEs: 'Notas de corazón',
        labelEn: 'Heart notes',
        valueEs: 'Madera de oud curada, mirra dulce, ládano',
        valueEn: 'Aged oud wood, sweet myrrh, labdanum',
      },
      {
        labelEs: 'Notas de fondo',
        labelEn: 'Base notes',
        valueEs: 'Pachulí oscuro, madera de guayaco, ámbar ahumado',
        valueEn: 'Dark patchouli, guaiac wood, smoked amber',
      },
    ],
    craftNoteEs: 'Maceración prolongada en lotes numerados de alta perfumería.',
    craftNoteEn: 'Extended maceration in numbered haute perfumery batches.',
    imageKey: 'creationParfumOud',
  },
  {
    id: 'cofre-maison-imperial',
    index: '04',
    divisionId: 'divine-maison',
    divisionLabel: 'ELLOHIWM DIVINE MAISON',
    categoryId: 'sensory-luxury',
    categoryEs: 'Experiencias de Lujo',
    categoryEn: 'Luxury Experiences',
    profileId: 'amber-spice',
    profileEs: 'Ámbar y especias',
    profileEn: 'Amber & Spices',
    nameEs: 'Trilogía Imperial · Colección Maison',
    nameEn: 'Imperial Trilogy · Maison Collection',
    formatEs: 'Estuche de 3 frascos · Experiencia privada',
    formatEn: '3-Flacon Coffret · Private Experience',
    summaryEs:
      'Curaduría de tres esencias de autor presentadas sobre seda azul noche con asesoría olfativa personalizada.',
    summaryEn:
      'Curated trio of author essences presented on midnight-blue silk with private olfactory consultation.',
    storyEs:
      'Diseñada para coleccionistas y espacios diplomáticos, la Trilogía Imperial reúne las tres firmas aromáticas de la casa junto a un servicio sensorial a medida.',
    storyEn:
      'Designed for collectors and executive suites, the Imperial Trilogy unites the house’s three signature scents with bespoke sensory consultation.',
    notesOrLayers: [
      {
        labelEs: 'Acorde diurno',
        labelEn: 'Daylight accord',
        valueEs: 'Cítricos dorados, té blanco y flores frescas',
        valueEn: 'Golden citrus, white tea, and fresh blossoms',
      },
      {
        labelEs: 'Acorde ceremonial',
        labelEn: 'Ceremonial accord',
        valueEs: 'Rosa damascena, azafrán y maderas suaves',
        valueEn: 'Damask rose, saffron, and smooth woods',
      },
      {
        labelEs: 'Acorde nocturno',
        labelEn: 'Evening accord',
        valueEs: 'Resina de incienso, ámbar cálido y sándalo',
        valueEn: 'Frankincense resin, warm amber, and sandalwood',
      },
    ],
    craftNoteEs: 'Incluye personalización de grabado y consulta olfativa privada.',
    craftNoteEn: 'Includes bespoke engraving and private olfactory consultation.',
    imageKey: 'divisionDivineMaison',
  },
  {
    id: 'elixir-armonia-aceites',
    index: '05',
    divisionId: 'universal-wellness',
    divisionLabel: 'ELLOHIWM Universal Wellness',
    categoryId: 'essential-oils',
    categoryEs: 'Aceites Esenciales',
    categoryEn: 'Essential Oils',
    profileId: 'botanical-calm',
    profileEs: 'Botánico y calmante',
    profileEn: 'Botanical & Calming',
    nameEs: 'Trío Armonía · Aceites Esenciales Puros',
    nameEn: 'Harmony Trio · Pure Essential Oils',
    formatEs: '3 × 30 ml · Destilación al vapor',
    formatEn: '3 × 30 ml · Steam Distilled',
    summaryEs:
      'Lavanda alpina, eucalipto radiata y bergamota prensada en frío en frascos ámbar de protección UV.',
    summaryEn:
      'Alpine lavender, eucalyptus radiata, and cold-pressed bergamot in UV-protective amber apothecary glass.',
    storyEs:
      'Formulados para crear atmósferas de descanso consciente, respiración profunda y equilibrio emocional diario bajo estándares de pureza botánica trazable.',
    storyEn:
      'Formulated to cultivate restful atmospheres, mindful breathing, and daily emotional balance under traceable botanical purity standards.',
    notesOrLayers: [
      {
        labelEs: 'Esencia Serena',
        labelEn: 'Serene Essence',
        valueEs: 'Lavanda fina y manzanilla romana para el descanso nocturno',
        valueEn: 'Fine lavender and Roman chamomile for evening rest',
      },
      {
        labelEs: 'Esencia Respira',
        labelEn: 'Breathe Essence',
        valueEs: 'Eucalipto radiata y hoja de romero para claridad mental',
        valueEn: 'Eucalyptus radiata and rosemary leaf for mental clarity',
      },
      {
        labelEs: 'Esencia Luz',
        labelEn: 'Light Essence',
        valueEs: 'Bergamota verde y petitgrain para elevar el ánimo matutino',
        valueEn: 'Green bergamot and petitgrain for morning uplift',
      },
    ],
    craftNoteEs: '100% origen botánico · Uso aromático y tópico diluido conforme a normativa sanitaria.',
    craftNoteEn: '100% botanical origin · Aromatic and diluted topical use per health regulations.',
    imageKey: 'creationWellnessOils',
  },
  {
    id: 'infusion-vitalidad-herbal',
    index: '06',
    divisionId: 'universal-wellness',
    divisionLabel: 'ELLOHIWM Universal Wellness',
    categoryId: 'herbal-blends',
    categoryEs: 'Mezclas Herbales',
    categoryEn: 'Herbal Blends',
    profileId: 'citrus-vitality',
    profileEs: 'Cítrico y vitalidad',
    profileEn: 'Citrus & Vitality',
    nameEs: 'Infusión Vitalidad · Flores y Hojas Enteras',
    nameEn: 'Vitality Infusion · Whole Flowers & Leaves',
    formatEs: '120 g · Cosecha botánica seleccionada',
    formatEn: '120 g · Selected Botanical Harvest',
    summaryEs:
      'Flores enteras de manzanilla, botones de rosa, menta fresca y cáscara cítrica para rituales de hidratación.',
    summaryEn:
      'Whole chamomile blossoms, rosebuds, fresh mint, and citrus peel for daily restorative hydration rituals.',
    storyEs:
      'Una mezcla herbal libre de cafeína concebida para acompañar pausas de autocuidado, digestión ligera y momentos de calma compartida.',
    storyEn:
      'A caffeine-free herbal blend crafted to accompany mindful self-care pauses, gentle digestion, and moments of shared calm.',
    notesOrLayers: [
      {
        labelEs: 'Base floral',
        labelEn: 'Floral base',
        valueEs: 'Flor entera de manzanilla y pétalos de rosa orgánica',
        valueEn: 'Whole chamomile blossoms and organic rose petals',
      },
      {
        labelEs: 'Nota herbal viva',
        labelEn: 'Fresh herbal note',
        valueEs: 'Menta piperita y hoja de toronjil seleccionada',
        valueEn: 'Peppermint leaf and curated lemon balm',
      },
      {
        labelEs: 'Ritual sugerido',
        labelEn: 'Suggested ritual',
        valueEs: 'Infusionar 5 minutos a 90 °C; disfrutar tibia o fría',
        valueEn: 'Steep 5 minutes at 90 °C; enjoy warm or chilled',
      },
    ],
    craftNoteEs: 'Sin saborizantes artificiales · Producto alimentario ajustado a requisitos sanitarios.',
    craftNoteEn: 'No artificial flavorings · Food-grade blend compliant with regulatory standards.',
    imageKey: 'creationWellnessBotanical',
  },
  {
    id: 'balsamo-seda-corporal',
    index: '07',
    divisionId: 'universal-wellness',
    divisionLabel: 'ELLOHIWM Universal Wellness',
    categoryId: 'body-care',
    categoryEs: 'Cuidado Corporal',
    categoryEn: 'Body Care',
    profileId: 'botanical-calm',
    profileEs: 'Botánico y calmante',
    profileEn: 'Botanical & Calming',
    nameEs: 'Bálsamo Seda & Óleo Botánico Corporal',
    nameEn: 'Silk Balm & Botanical Body Oil',
    formatEs: '200 ml Bálsamo + 150 ml Óleo',
    formatEn: '200 ml Balm + 150 ml Oil',
    summaryEs:
      'Manteca de karité virgen, escualano de oliva y aceite de almendra dulce para piel sensible y nutrición profunda.',
    summaryEn:
      'Virgin shea butter, olive squalane, and sweet almond oil for sensitive skin and deep restorative nourishment.',
    storyEs:
      'Formulado con textura fundente de rápida absorción para devolver confort, elasticidad y suavidad a la piel tras el baño o sesiones de relajación corporal.',
    storyEn:
      'Formulated with a melting, fast-absorbing texture to restore comfort, suppleness, and softness after bathing or body relaxation sessions.',
    notesOrLayers: [
      {
        labelEs: 'Nutrición lipídica',
        labelEn: 'Lipid nourishment',
        valueEs: 'Manteca de karité prensada en frío y aceite de oliva virgen',
        valueEn: 'Cold-pressed shea butter and virgin olive oil',
      },
      {
        labelEs: 'Calma cutánea',
        labelEn: 'Skin soothing',
        valueEs: 'Extracto de caléndula, avena coloidal y vitamina E natural',
        valueEn: 'Calendula extract, colloidal oat, and natural vitamin E',
      },
      {
        labelEs: 'Aplicación recomendada',
        labelEn: 'Recommended application',
        valueEs: 'Masaje suave sobre piel ligeramente húmeda mañana y noche',
        valueEn: 'Gentle massage onto slightly damp skin morning and evening',
      },
    ],
    craftNoteEs: 'Fórmula dermatológicamente respetuosa, libre de parabenos y siliconas.',
    craftNoteEn: 'Skin-respectful formula free from parabens and silicones.',
    imageKey: 'creationWellnessBody',
  },
  {
    id: 'ritual-serenidad-integral',
    index: '08',
    divisionId: 'universal-wellness',
    divisionLabel: 'ELLOHIWM Universal Wellness',
    categoryId: 'essential-oils',
    categoryEs: 'Bienestar Integral',
    categoryEn: 'Holistic Wellness',
    profileId: 'citrus-vitality',
    profileEs: 'Cítrico y vitalidad',
    profileEn: 'Citrus & Vitality',
    nameEs: 'Ritual Santuario · Experiencia Botánica Completa',
    nameEn: 'Sanctuary Ritual · Complete Botanical Set',
    formatEs: 'Cofre integral · Aceites, mortero e infusión',
    formatEn: 'Complete Coffret · Oils, Mortar & Infusion',
    summaryEs:
      'Set de autocuidado integral con aceites esenciales, mezcla herbal calmante y guía de respiración consciente.',
    summaryEn:
      'Holistic self-care set combining essential oils, calming herbal blend, and a mindful breathing ritual guide.',
    storyEs:
      'Pensado para transformar el hogar en un espacio sereno de pausa y reconexión entre cuerpo, mente y entorno.',
    storyEn:
      'Designed to transform the home into a calm space for pause and reconnection across body, mind, and environment.',
    notesOrLayers: [
      {
        labelEs: 'Aromaterapia ambiental',
        labelEn: 'Ambient aromatherapy',
        valueEs: 'Sinergia de eucalipto, lavanda y notas cítricas suaves',
        valueEn: 'Synergy of eucalyptus, lavender, and gentle citrus notes',
      },
      {
        labelEs: 'Infusión botánica',
        labelEn: 'Botanical infusion',
        valueEs: 'Mezcla floral de manzanilla y hojas aromáticas',
        valueEn: 'Floral blend of chamomile and aromatic leaves',
      },
      {
        labelEs: 'Guía de bienestar',
        labelEn: 'Wellness guide',
        valueEs: 'Rutina de 15 minutos de respiración y pausa sensorial',
        valueEn: '15-minute breathing and sensory pause routine',
      },
    ],
    craftNoteEs: 'Ingredientes trazables seleccionados bajo estándares de calidad y seguridad.',
    craftNoteEn: 'Traceable ingredients curated under strict quality and safety standards.',
    imageKey: 'divisionUniversalWellness',
  },
];

