export interface EmblemLayer {
  id: string;
  index: string;
  number: number;
  x: number;
  y: number;
  titleEs: string;
  titleEn: string;
  categoryEs: string;
  categoryEn: string;
  meaningEs: string;
  meaningEn: string;
  paletteRefEs: string;
  paletteRefEn: string;
}

export const BRAND = {
  fullName: 'JOURNEY ELLOHIWM®',
  shortName: 'ELLOHIWM®',
  institutionalName: 'ELLOHIWM UNIVERSAL ESSENCE',
  corporation: 'UNIVERSAL ESSENCE CORPORATION',
  officialLogoPath: '/assets/aistudio/Designer__6__fb10f980.png',
  slogan: {
    es: 'IDEAS QUE TRANSCIENDEN',
    en: 'IDEAS THAT TRANSCEND',
  },
  corporateMotto: {
    es: 'Ideas que trascienden. Creaciones que transforman.',
    en: 'Ideas that transcend. Creations that transform.',
  },
  purposeTagline: {
    es: 'Excelencia empresarial con propósito humano.',
    en: 'Business excellence with human purpose.',
  },
  palette: {
    imperialBlue: '#06489A',
    deepBlue: '#061A40',
    electricBlue: '#0874D5',
    luminousBlue: '#21A8F6',
    imperialGold: '#D99A24',
    brightGold: '#FFD86A',
    darkGold: '#8A5510',
    diamondWhite: '#F7F4E8',
    metallicSilver: '#C9CCD0',
    terrestrialGreen: '#487A35',
  },
  media: {
    heroArchitecture: '/src/assets/images/hero_corporate_architecture_1797691948802.jpg',
    technologySystems: '/src/assets/images/division_technology_systems_1797691948863.jpg',
    globalStrategy: '/src/assets/images/division_global_strategy_1797691949368.jpg',
    councilLeadership: '/src/assets/images/council_executive_leadership_1797721585741.jpg',
    corporateWing: '/src/assets/images/corporate_headquarters_wing_1797721585101.jpg',
    foundationRehab: '/src/assets/images/foundation_rehab_physiotherapy_1797721585650.jpg',
    foundationClownsMusic: '/src/assets/images/foundation_clowns_music_joy_1797721586432.jpg',
    foundationWomenSalon: '/src/assets/images/foundation_women_salon_dignity_1797721585637.jpg',
    foundationExcursionMeals: '/src/assets/images/foundation_excursion_healing_meals_1797721587045.jpg',
    foundationBotanicalExcursion: '/src/assets/images/foundation_botanical_excursion_1797724245069.jpg',
    foundationClownMagic: '/src/assets/images/foundation_clown_magic_show_1797724246780.jpg',
    foundationArtCrafts: '/src/assets/images/foundation_art_recreation_crafts_1797724242171.jpg',
    foundationCoastalPicnic: '/src/assets/images/foundation_coastal_picnic_joy_1797724245999.jpg',
    divisionDivineMaison: '/src/assets/images/division_divine_maison_1797898262751.jpg',
    divisionUniversalWellness: '/src/assets/images/division_universal_wellness_1797898261960.jpg',
    divisionCelestiarStudios: '/src/assets/images/division_celestiar_studios_1797898262054.jpg',
    divisionAeterlumHeritage: '/src/assets/images/division_aeterlum_heritage_1797898262233.jpg',
    essenceTechWearable: '/src/assets/images/essencetech_wearable_showcase_1797898262932.jpg',
    creationParfumLumiere: '/src/assets/images/creation_parfum_lumiere_1797898510146.jpg',
    creationParfumCeleste: '/src/assets/images/creation_parfum_celeste_1797898510977.jpg',
    creationParfumOud: '/src/assets/images/creation_parfum_oud_1797898511746.jpg',
    creationWellnessOils: '/src/assets/images/creation_wellness_oils_1797898512293.jpg',
    creationWellnessBotanical: '/src/assets/images/creation_wellness_botanical_1797898513682.jpg',
    creationWellnessBody: '/src/assets/images/creation_wellness_body_1797898513697.jpg',
    hauteParfumerieCrest: '/src/assets/images/haute_parfumerie_crest_1797899603252.jpg',
    essencetechApp: '/src/assets/images/essencetech_essence_app_1797938434777.jpg',
    essencetechBand: '/src/assets/images/essencetech_essence_band_1797938434554.jpg',
    essencetechWellnessAi: '/src/assets/images/essencetech_wellness_ai_1797938434975.jpg',
    essencetechSpatialLab: '/src/assets/images/essencetech_spatial_lab_1797938435698.jpg',
    essencetechAcousticSanctuary: '/src/assets/images/essencetech_acoustic_sanctuary_1797938434295.jpg',
    essencetechCorporatePlatform: '/src/assets/images/essencetech_corporate_platform_1797938439193.jpg',
  },
  bootstrappedAdminEmail: 'journeycubano@gmail.com',
  officialDomain: 'www.ellohiwmuniversal.studio.com',
  officialUrl: 'https://www.ellohiwmuniversal.studio.com',
  squarespaceProfileId: '69ba479c0819913c6e5ab3cd',
} as const;

export const INSTITUTIONAL_CHARTER = {
  presentation: {
    es: [
      'ELLOHIWM UNIVERSAL ESSENCE se concibe como una corporación multidivisional de proyección internacional, fundamentada en la excelencia empresarial, la innovación, la creatividad, la responsabilidad social y una filosofía de inspiración espiritual.',
      'Su modelo corporativo integra actividades comerciales, tecnológicas, creativas, de bienestar y humanitarias mediante una estructura organizativa orientada al desarrollo sostenible, la generación de valor y el servicio a la humanidad.',
      'La corporación aspira a establecer un ecosistema empresarial en el que cada división desarrolle sus competencias específicas, manteniendo una identidad institucional compartida y principios comunes de integridad, calidad, respeto y responsabilidad.',
      'Su filosofía reconoce que el crecimiento económico puede coexistir con la conciencia social, la dignidad humana y el compromiso con el planeta.',
    ],
    en: [
      'ELLOHIWM UNIVERSAL ESSENCE is conceived as an international multidivisional corporation grounded in business excellence, innovation, creativity, social responsibility, and a spiritually inspired philosophy.',
      'Its corporate model integrates commercial, technological, creative, wellness, and humanitarian activities through an organizational structure dedicated to sustainable development, value creation, and service to humanity.',
      'The corporation aspires to build a business ecosystem in which each division develops its specialized capabilities while sharing one institutional identity and common principles of integrity, quality, respect, and responsibility.',
      'Its philosophy recognizes that economic growth can coexist with social conscience, human dignity, and commitment to the planet.',
    ],
  },
  missionCommitments: {
    es: [
      {
        index: '01',
        title: 'Excelencia empresarial',
        detail: 'Promover elevados estándares de calidad, profesionalidad y responsabilidad.',
      },
      {
        index: '02',
        title: 'Innovación con propósito',
        detail: 'Desarrollar soluciones que respondan a necesidades humanas reales.',
      },
      {
        index: '03',
        title: 'Bienestar integral',
        detail: 'Fomentar experiencias y productos orientados al cuidado personal y la calidad de vida.',
      },
      {
        index: '04',
        title: 'Responsabilidad humanitaria',
        detail: 'Impulsar iniciativas de acompañamiento, solidaridad y desarrollo comunitario.',
      },
      {
        index: '05',
        title: 'Compromiso con el planeta',
        detail: 'Incorporar criterios éticos y ambientales en las decisiones empresariales.',
      },
    ],
    en: [
      {
        index: '01',
        title: 'Business Excellence',
        detail: 'Promote elevated standards of quality, professionalism, and accountability.',
      },
      {
        index: '02',
        title: 'Purposeful Innovation',
        detail: 'Develop solutions that address genuine human needs.',
      },
      {
        index: '03',
        title: 'Holistic Wellness',
        detail: 'Foster experiences and products dedicated to personal care and quality of life.',
      },
      {
        index: '04',
        title: 'Humanitarian Responsibility',
        detail: 'Advance initiatives of accompaniment, solidarity, and community development.',
      },
      {
        index: '05',
        title: 'Commitment to the Planet',
        detail: 'Integrate ethical and environmental criteria into corporate decision-making.',
      },
    ],
  },
  visionAspiration: {
    es: 'Nuestra aspiración es demostrar que la prosperidad empresarial puede convertirse en un instrumento de creación, progreso y servicio a la humanidad.',
    en: 'Our aspiration is to demonstrate that business prosperity can become an instrument of creation, progress, and service to humanity.',
  },
  governance: {
    introEs: [
      'ELLOHIWM UNIVERSAL ESSENCE promoverá un modelo de gobierno orientado a garantizar la coordinación estratégica, la transparencia y la responsabilidad de sus distintas áreas empresariales.',
      'La entidad matriz asumirá, conforme a su futura estructura jurídica, las funciones generales de dirección institucional, supervisión financiera, planificación estratégica, protección de activos y coordinación corporativa.',
      'Cada división desarrollará sus actividades mediante responsabilidades definidas, objetivos específicos y mecanismos adecuados de seguimiento y evaluación.',
    ],
    introEn: [
      'ELLOHIWM UNIVERSAL ESSENCE promotes a governance model designed to ensure strategic coordination, transparency, and accountability across all business areas.',
      'In accordance with its future legal structure, the parent entity will assume overall institutional direction, financial oversight, strategic planning, asset protection, and corporate coordination.',
      'Each division operates with defined responsibilities, specific objectives, and structured monitoring and evaluation mechanisms.',
    ],
    principlesEs: [
      'Integridad y transparencia',
      'Responsabilidad financiera',
      'Cumplimiento normativo',
      'Protección de la propiedad intelectual',
      'Calidad y excelencia operativa',
      'Respeto a los derechos humanos',
      'Responsabilidad ambiental',
      'Innovación y mejora continua',
    ],
    principlesEn: [
      'Integrity and transparency',
      'Financial responsibility',
      'Regulatory compliance',
      'Intellectual property protection',
      'Operational quality and excellence',
      'Respect for human rights',
      'Environmental responsibility',
      'Innovation and continuous improvement',
    ],
  },
  purposeDeclaration: {
    es: [
      'ELLOHIWM UNIVERSAL ESSENCE reconoce que la verdadera trascendencia empresarial se construye mediante la combinación de visión, responsabilidad y acción.',
      'Nuestra organización aspira a generar prosperidad a través de creaciones que aporten belleza, conocimiento, innovación y bienestar.',
      'Cada división constituye una expresión especializada de una misma filosofía institucional: desarrollar iniciativas capaces de contribuir al progreso humano sin renunciar a los principios de integridad, respeto y compasión.',
      'Creemos en una forma de liderazgo que reconoce el valor de las personas, la importancia del planeta y la responsabilidad de construir un legado positivo para las generaciones futuras.',
    ],
    en: [
      'ELLOHIWM UNIVERSAL ESSENCE recognizes that true corporate transcendence is built through the union of vision, responsibility, and action.',
      'Our organization aspires to generate prosperity through creations that contribute beauty, knowledge, innovation, and well-being.',
      'Each division is a specialized expression of one shared institutional philosophy: building initiatives that advance human progress without compromising integrity, respect, and compassion.',
      'We believe in leadership that honors the worth of people, the stewardship of the planet, and the responsibility of leaving a positive legacy for future generations.',
    ],
  },
  globalManifesto: {
    preamble: {
      es: [
        'Desde una convicción profunda de servicio universal, JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION proclama este manifiesto como brújula permanente de su expansión internacional, su gobernanza y cada creación que entrega al mundo.',
        'Creemos que una corporación del siglo XXI no se mide únicamente por su alcance económico, sino por la elevación humana, cultural, científica y espiritual que despierta en cada comunidad con la que interactúa.',
      ],
      en: [
        'Grounded in a deep conviction of universal service, JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION sets forth this manifesto as the enduring compass for its international growth, governance, and every creation offered to the world.',
        'We believe a twenty-first-century corporation is measured not merely by economic reach, but by the human, cultural, scientific, and spiritual elevation it awakens in every community it touches.',
      ],
    },
    globalVisionPillars: {
      es: [
        {
          index: '01',
          horizon: 'Proyección Internacional',
          title: 'Puentes Culturales Sin Fronteras',
          detail:
            'Construimos una presencia global respetuosa de la identidad de cada nación, uniendo la excelencia artesanal de la alta perfumería, el bienestar botánico y la creatividad audiovisual en un diálogo universal de belleza y respeto.',
        },
        {
          index: '02',
          horizon: 'Ecosistema Multidivisional',
          title: 'Sinergia Entre Arte, Ciencia y Humanidad',
          detail:
            'Nuestras seis divisiones operan como un organismo vivo donde la tecnología EssenceTech potencia el bienestar natural, la cultura inspira conciencia y el éxito empresarial fortalece de manera directa la obra de la Fundación de los Milagros.',
        },
        {
          index: '03',
          horizon: 'Horizonte Intergeneracional',
          title: 'Legado Perdurable Para Las Próximas Generaciones',
          detail:
            'Cada decisión estratégica se evalúa pensando en las próximas décadas: diseñamos marcas, plataformas y espacios concebidos para perdurar, proteger el patrimonio vivo y abrir caminos de prosperidad digna.',
        },
      ],
      en: [
        {
          index: '01',
          horizon: 'International Reach',
          title: 'Cultural Bridges Without Borders',
          detail:
            'We build a global presence respectful of every nation’s heritage, uniting artisanal haute perfumery, botanical wellness, and audiovisual storytelling in a universal dialogue of beauty and dignity.',
        },
        {
          index: '02',
          horizon: 'Multidivisional Ecosystem',
          title: 'Synergy of Art, Science & Humanity',
          detail:
            'Our six divisions operate as one living ecosystem where EssenceTech advances natural well-being, culture awakens conscience, and business prosperity directly sustains the Foundation of Miracles.',
        },
        {
          index: '03',
          horizon: 'Intergenerational Horizon',
          title: 'Enduring Legacy for Future Generations',
          detail:
            'Every strategic decision is weighed across decades: we design brands, digital spaces, and institutions built to endure, safeguard living heritage, and open pathways of dignified prosperity.',
        },
      ],
    },
    ethicalCommitments: {
      es: [
        {
          index: '01',
          clause: 'Dignidad Humana',
          title: 'Respeto Absoluto a Cada Persona',
          detail:
            'Colocamos la vida, la dignidad, la inclusión y la equidad en el centro de nuestras relaciones laborales, comerciales y comunitarias, rechazando toda forma de discriminación o explotación.',
        },
        {
          index: '02',
          clause: 'Transparencia e Integridad',
          title: 'Gobierno Ético y Rendición de Cuentas',
          detail:
            'Actuamos con verdad en cada contrato, comunicación institucional y gestión financiera, protegiendo la confianza de aliados, colaboradores, beneficiarios y familias.',
        },
        {
          index: '03',
          clause: 'Tecnología Responsable',
          title: 'Innovación Humana y Privacidad de Datos',
          detail:
            'En ELLOHIWM EssenceTech desarrollamos inteligencia artificial y herramientas digitales que acompañan y empoderan al ser humano sin invadir su privacidad ni sustituir el criterio clínico o humano.',
        },
        {
          index: '04',
          clause: 'Custodia Planetaria',
          title: 'Sostenibilidad y Origen Consciente',
          detail:
            'Promovemos la selección ética de materias primas botánicas, la reducción responsable de huella ambiental y el respeto profundo a la biodiversidad de la Tierra.',
        },
        {
          index: '05',
          clause: 'Compromiso Humanitario',
          title: 'Prosperidad Compartida y Servicio Solidario',
          detail:
            'Reafirmamos que el propósito más alto del crecimiento corporativo es multiplicar el amor, la alegría y el bienestar integral a través de programas sociales concretos para mujeres, niños y familias.',
        },
      ],
      en: [
        {
          index: '01',
          clause: 'Human Dignity',
          title: 'Unconditional Respect for Every Person',
          detail:
            'We place life, dignity, inclusion, and fairness at the center of our workplace, commercial, and community relationships, rejecting every form of discrimination or exploitation.',
        },
        {
          index: '02',
          clause: 'Transparency & Integrity',
          title: 'Ethical Governance & Accountability',
          detail:
            'We uphold truthfulness in every contract, institutional disclosure, and financial stewardship decision, safeguarding the trust of partners, teams, beneficiaries, and families.',
        },
        {
          index: '03',
          clause: 'Responsible Technology',
          title: 'Human-Centered Innovation & Data Privacy',
          detail:
            'Through ELLOHIWM EssenceTech we build AI and digital tools that accompany and empower human well-being without compromising privacy or replacing qualified human and clinical judgment.',
        },
        {
          index: '04',
          clause: 'Planetary Stewardship',
          title: 'Sustainability & Conscious Sourcing',
          detail:
            'We champion ethical sourcing of botanical raw materials, responsible environmental footprint reduction, and deep respect for Earth’s biodiversity.',
        },
        {
          index: '05',
          clause: 'Humanitarian Commitment',
          title: 'Shared Prosperity & Compassionate Service',
          detail:
            'We reaffirm that the highest purpose of corporate growth is to multiply love, joy, and holistic well-being through tangible social programs for women, children, and families.',
        },
      ],
    },
    closingOath: {
      es: '«Que cada idea que nazca en JOURNEY ELLOHIWM® sea fiel a la verdad, honre la dignidad humana, cuide la Tierra y deje una huella luminosa de amor y excelencia en el mundo.»',
      en: '“May every idea born within JOURNEY ELLOHIWM® remain faithful to truth, honor human dignity, safeguard Earth, and leave a luminous imprint of love and excellence upon the world.”',
    },
  },
} as const;

export const EMBLEM_SYMBOLIC_LAYERS: EmblemLayer[] = [
  {
    id: 'upper-triangle',
    index: '01',
    number: 1,
    x: 50,
    y: 9,
    titleEs: 'Triángulo superior con caracteres hebreos',
    titleEn: 'Upper Triangle with Hebrew Inscription',
    categoryEs: 'Origen y propósito trascendente',
    categoryEn: 'Origin & Transcendent Purpose',
    meaningEs:
      'Corona la arquitectura del emblema como referencia de sabiduría superior, integridad ética y principio orientador que da sentido a cada iniciativa de la corporación.',
    meaningEn:
      'Crowns the architecture of the emblem as a symbol of higher wisdom, ethical integrity, and the guiding principle behind every corporate initiative.',
    paletteRefEs: 'Oro imperial (#D99A24) y Oro brillante (#FFD86A)',
    paletteRefEn: 'Imperial Gold (#D99A24) & Bright Gold (#FFD86A)',
  },
  {
    id: 'imperial-crown',
    index: '02',
    number: 2,
    x: 50,
    y: 19,
    titleEs: 'Corona dorada con piedras azules',
    titleEn: 'Golden Crown with Blue Gemstones',
    categoryEs: 'Excelencia y gobierno corporativo',
    categoryEn: 'Excellence & Corporate Governance',
    meaningEs:
      'Simboliza liderazgo responsable, autoridad serena y alto estándar de calidad. Las gemas azules evocan la claridad intelectual, la confianza institucional y la seguridad.',
    meaningEn:
      'Represents responsible leadership, poised authority, and elevated standards of quality. The blue gemstones signify intellectual clarity, institutional trust, and security.',
    paletteRefEs: 'Oro imperial (#D99A24) y Azul eléctrico (#0874D5)',
    paletteRefEn: 'Imperial Gold (#D99A24) & Electric Blue (#0874D5)',
  },
  {
    id: 'golden-silver-wings',
    index: '03',
    number: 3,
    x: 20,
    y: 35,
    titleEs: 'Alas doradas y plateadas',
    titleEn: 'Golden and Silver Wings',
    categoryEs: 'Proyección global e innovación',
    categoryEn: 'Global Reach & Innovation',
    meaningEs:
      'Expresan elevación, impulso estratégico y capacidad de trascender fronteras. La unión del oro y la plata equilibra el valor perdurable con la precisión tecnológica moderna.',
    meaningEn:
      'Express elevation, strategic momentum, and the capacity to transcend borders. Pairing gold with metallic silver balances enduring value with modern technological precision.',
    paletteRefEs: 'Oro brillante (#FFD86A) y Plata metálica (#C9CCD0)',
    paletteRefEn: 'Bright Gold (#FFD86A) & Metallic Silver (#C9CCD0)',
  },
  {
    id: 'diamond-ring',
    index: '04',
    number: 4,
    x: 68,
    y: 37,
    titleEs: 'Aro dorado con piedras brillantes',
    titleEn: 'Golden Ring Set with Brilliant Stones',
    categoryEs: 'Cohesión y solidez estructural',
    categoryEn: 'Cohesion & Structural Solidity',
    meaningEs:
      'Enmarca el núcleo planetario en un círculo continuo de protección, excelencia y transparencia, representando la integración armónica de todas las divisiones corporativas.',
    meaningEn:
      'Frames the planetary core in an unbroken circle of protection, excellence, and transparency, symbolizing the harmonious integration of all corporate divisions.',
    paletteRefEs: 'Oro oscuro (#8A5510) y Blanco diamante (#F7F4E8)',
    paletteRefEn: 'Dark Gold (#8A5510) & Diamond White (#F7F4E8)',
  },
  {
    id: 'planet-earth',
    index: '05',
    number: 5,
    x: 41,
    y: 33,
    titleEs: 'El planeta Tierra',
    titleEn: 'Planet Earth',
    categoryEs: 'Identidad universal y responsabilidad',
    categoryEn: 'Universal Identity & Stewardship',
    meaningEs:
      'Refleja la vocación internacional de UNIVERSAL ESSENCE CORPORATION y su compromiso con soluciones útiles, humanas y sostenibles a escala global.',
    meaningEn:
      'Reflects the international vocation of UNIVERSAL ESSENCE CORPORATION and its commitment to useful, human-centered, and sustainable solutions on a global scale.',
    paletteRefEs: 'Azul imperial (#06489A), Azul luminoso (#21A8F6) y Verde terrestre (#487A35)',
    paletteRefEn: 'Imperial Blue (#06489A), Luminous Blue (#21A8F6) & Terrestrial Green (#487A35)',
  },
  {
    id: 'golden-e-waves',
    index: '06',
    number: 6,
    x: 50,
    y: 38,
    titleEs: 'Letra «E» dorada con líneas onduladas',
    titleEn: 'Golden Letter "E" with Flowing Waves',
    categoryEs: 'Esencia viva de ELLOHIWM®',
    categoryEn: 'Living Essence of ELLOHIWM®',
    meaningEs:
      'Monograma central que encarna la marca ELLOHIWM®. Sus trazos ondulados representan el flujo continuo del conocimiento, la energía creativa y la adaptabilidad tecnológica.',
    meaningEn:
      'Central monogram embodying the ELLOHIWM® brand. Its flowing wave contours represent the continuous movement of knowledge, creative energy, and technological adaptability.',
    paletteRefEs: 'Oro imperial (#D99A24) y Oro brillante (#FFD86A)',
    paletteRefEn: 'Imperial Gold (#D99A24) & Bright Gold (#FFD86A)',
  },
  {
    id: 'central-light-beam',
    index: '07',
    number: 7,
    x: 50,
    y: 55,
    titleEs: 'Rayo de luz central',
    titleEn: 'Central Beam of Light',
    categoryEs: 'Claridad y visión estratégica',
    categoryEn: 'Clarity & Strategic Vision',
    meaningEs:
      'Eje vertical luminoso que desciende desde el vértice superior a través del mundo hasta la denominación corporativa, uniendo propósito, conocimiento y ejecución.',
    meaningEn:
      'Vertical luminous axis descending from the upper apex through the globe to the corporate title, uniting purpose, knowledge, and execution.',
    paletteRefEs: 'Blanco diamante (#F7F4E8) y Oro brillante (#FFD86A)',
    paletteRefEn: 'Diamond White (#F7F4E8) & Bright Gold (#FFD86A)',
  },
  {
    id: 'corporate-signature',
    index: '08',
    number: 8,
    x: 50,
    y: 80,
    titleEs: 'JOURNEY ELLOHIWM® y lema corporativo',
    titleEn: 'JOURNEY ELLOHIWM® & Corporate Slogan',
    categoryEs: 'Firma institucional y promesa de marca',
    categoryEn: 'Institutional Signature & Brand Promise',
    meaningEs:
      'Integra la denominación oficial JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION junto al lema «IDEAS QUE TRANSCIENDEN», consolidando una identidad perdurable e inalterable.',
    meaningEn:
      'Unites the official title JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION with the slogan "IDEAS THAT TRANSCEND", establishing an enduring and unmistakable identity.',
    paletteRefEs: 'Oro imperial (#D99A24), Azul profundo (#061A40) y Blanco diamante (#F7F4E8)',
    paletteRefEn: 'Imperial Gold (#D99A24), Deep Blue (#061A40) & Diamond White (#F7F4E8)',
  },
];

export const STORAGE_KEYS = {
  language: 'ellohiwm_lang',
  theme: 'ellohiwm_theme',
  highContrast: 'ellohiwm_high_contrast',
  primaryLogo: 'ellohiwm_official_logo_primary',
  iconLogo: 'ellohiwm_official_logo_icon',
} as const;
