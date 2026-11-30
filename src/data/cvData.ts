export type Locale = 'fr' | 'en';

export type ExperienceCategory = 'all' | 'agency' | 'events' | 'marketing';

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceCategory, 'all'>;
  role: Record<Locale, string>;
  company: string;
  location: string;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
  bullets: Record<Locale, string[]>;
  voiceNarrative: Record<Locale, string>;
}

export interface EducationItem {
  id: string;
  degree: Record<Locale, string>;
  institution: string;
  period: string;
  detail: Record<Locale, string>;
  voiceNarrative: Record<Locale, string>;
}

export interface SkillGroup {
  id: string;
  label: Record<Locale, string>;
  items: Record<Locale, string[]>;
}

export interface LanguageItem {
  name: Record<Locale, string>;
  level: string;
  note?: Record<Locale, string>;
}

export interface QuickPrompt {
  id: string;
  label: Record<Locale, string>;
  query: Record<Locale, string>;
}

export interface VoiceAnswer {
  title: string;
  answer: string;
  sectionId?: string;
  highlightId?: string;
  action?: 'open-pdf';
}

export const CV_PDF_PATH = `${import.meta.env.BASE_URL}assets/aistudio/CV_Professionnel_Minimaliste_Inge_nieur_Noir_et_Blanc_3be4970d.pdf`;

export const PROFILE = {
  fullName: 'Sirine Massoussi',
  phone: '06 61 94 63 20',
  phoneHref: 'tel:+33661946320',
  email: 'sirine.massoussi78@gmail.com',
  location: 'Paris, France · 75014',
  headline: {
    fr: 'Communication & Pilotage de Projets',
    en: 'Communication & Project Management',
  } satisfies Record<Locale, string>,
  kicker: {
    fr: 'EFAP Paris · 4e année Bachelor Communication',
    en: 'EFAP Paris · 4th-Year Bachelor in Communication',
  } satisfies Record<Locale, string>,
  summary: {
    fr: "Étudiante en 4e année de Bachelor Communication à l'EFAP Paris, je me distingue par une vraie appétence pour la coordination et le pilotage de projets. Rigoureuse, proactive et à l'aise dans les environnements exigeants, je suis capable de jongler entre plusieurs missions tout en gardant le cap sur les délais et la qualité. Mon parcours, entre agences, annonceurs et une expérience internationale à Madrid, m'a forgé une vision à 360° de la communication.",
    en: 'A 4th-year Bachelor in Communication student at EFAP Paris with a strong drive for project coordination and end-to-end delivery. Rigorous, proactive, and comfortable in fast-paced environments, I balance multiple workstreams while safeguarding deadlines and quality. My path across agencies, brands, and an international exchange in Madrid has given me a 360-degree view of communication.',
  } satisfies Record<Locale, string>,
  elevatorPitch: {
    fr: "Bonjour, je m'appelle Sirine Massoussi. Je suis actuellement en quatrième année de Bachelor Communication à l'EFAP Paris, après un échange universitaire à IE University à Madrid. Mon parcours mêle agences, événementiel haut de gamme et grands groupes : j'ai piloté des projets marketing pour SFR chez Publicis Saatchi, géré l'expérience client chez Comet Meetings, travaillé sur l'influence digitale chez Ykone à Tunis et contribué aux événements des hôtels Pullman au sein du groupe Accor. Je parle couramment français, anglais et arabe, avec un niveau B1 en espagnol, et je maîtrise la suite Adobe ainsi que les fondamentaux SEO.",
    en: 'Hello, I am Sirine Massoussi, a fourth-year Bachelor in Communication student at EFAP Paris with an international exchange year at IE University in Madrid. My experience spans agencies, hospitality events, and major brands: I coordinated marketing campaigns for SFR at Publicis Saatchi, managed on-site client experience at Comet Meetings, built influencer strategies at Ykone in Tunis, and supported Pullman hotel events at Accor. I am fluent in French, English, and Arabic, speak intermediate Spanish, and work daily with Adobe Creative Cloud and SEO.',
  } satisfies Record<Locale, string>,
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'publicis-saatchi',
    category: 'agency',
    role: {
      fr: 'Assistante Chef de Projet',
      en: 'Assistant Project Manager',
    },
    company: 'Groupe Publicis, Saatchi',
    location: 'Paris',
    period: {
      fr: 'Septembre 2025 – Février 2026',
      en: 'September 2025 – February 2026',
    },
    summary: {
      fr: 'Pilotage de projets marketing PLV et digitaux pour le compte SFR sur les temps forts commerciaux.',
      en: 'End-to-end coordination of retail POS and web marketing campaigns for SFR across peak retail periods.',
    },
    bullets: {
      fr: [
        'Coordination et pilotage de projets marketing (PLV & site web) pour SFR',
        'Élaboration et suivi de rétroplannings',
        'Gestion des temps forts commerciaux (Black Friday, Noël, Soldes, lancements produits)',
        'Supervision de campagnes multicanales (cohérence de marque, déclinaisons visuelles, livraison des assets)',
        'Coordination des parties prenantes pour assurer la fluidité des projets',
        'Garantie de la cohérence visuelle et du respect des guidelines de marque',
      ],
      en: [
        'Coordinated and managed marketing projects (POS displays & website) for SFR',
        'Built and tracked detailed production timelines and retroplannings',
        'Managed major commercial peaks including Black Friday, Christmas, seasonal sales, and product launches',
        'Supervised omnichannel campaigns covering brand consistency, visual adaptations, and asset delivery',
        'Aligned internal and external stakeholders to keep workflows smooth',
        'Enforced visual consistency and strict brand guideline compliance',
      ],
    },
    voiceNarrative: {
      fr: "Chez Publicis Saatchi à Paris, de septembre 2025 à février 2026, j'ai été Assistante Chef de Projet pour le compte SFR. J'y ai coordonné les projets PLV et web, conçu et suivi les rétroplannings, et piloté des temps forts majeurs comme le Black Friday, Noël, les soldes et les lancements produits, tout en garantissant la cohérence visuelle et la livraison des assets multicanaux.",
      en: 'At Publicis Saatchi in Paris from September 2025 to February 2026, I worked as an Assistant Project Manager on the SFR account. I coordinated retail POS and web deliverables, maintained production retroplannings, and steered major retail peaks such as Black Friday, Christmas, seasonal sales, and product launches while ensuring brand consistency across channels.',
    },
  },
  {
    id: 'comet-meetings',
    category: 'events',
    role: {
      fr: 'Assistante Expérience Client',
      en: 'Client Experience Assistant',
    },
    company: 'Comet Meetings',
    location: 'Paris',
    period: {
      fr: 'Septembre 2024 – Février 2025',
      en: 'September 2024 – February 2025',
    },
    summary: {
      fr: 'Accueil haut de gamme, coordination logistique sur site et création de supports visuels pour les événements.',
      en: 'High-touch on-site client coordination, event logistics roadmaps, and visual collateral production.',
    },
    bullets: {
      fr: [
        'Point de contact quotidien des clients sur site, garantissant une expérience fluide et haut de gamme',
        'Élaboration des roadmaps des événements du jour et gestion des plannings du staff et des équipes logistiques',
        'Accueil et accompagnement des clients tout au long de leur événement',
        'Supervision de la logistique du site : mise en place des espaces de travail, gestion du matériel et coordination des prestataires',
        'Coordination entre l’équipe de restauration et Comet : communication des besoins clients, suivi qualité et gestion des retours',
        'Création d’affiches et de posters pour les événements',
      ],
      en: [
        'Served as daily on-site point of contact ensuring a seamless, high-end client experience',
        'Prepared daily event roadmaps and managed schedules for staff and logistics teams',
        'Welcomed and supported corporate clients throughout their events',
        'Supervised venue logistics including room setup, equipment management, and vendor coordination',
        'Bridged communication between catering teams and Comet for client requirements, quality checks, and feedback',
        'Designed posters and visual signage for events',
      ],
    },
    voiceNarrative: {
      fr: "Chez Comet Meetings à Paris, de septembre 2024 à février 2025, j'étais Assistante Expérience Client. J'étais le point de contact quotidien des clients sur site, j'élaborais les roadmaps événementielles et les plannings logistiques, je coordonnais les prestataires et la restauration, et je créais également des affiches pour les événements.",
      en: 'At Comet Meetings in Paris from September 2024 to February 2025, I worked as Client Experience Assistant. I acted as the daily on-site contact for clients, built daily event roadmaps and staff schedules, coordinated catering and vendors, and designed event posters.',
    },
  },
  {
    id: 'agence-ykone',
    category: 'agency',
    role: {
      fr: 'Assistante Chargée de Projet',
      en: 'Assistant Project Coordinator',
    },
    company: 'Agence Ykone',
    location: 'Tunis',
    period: {
      fr: 'Janvier 2024 – Avril 2024',
      en: 'January 2024 – April 2024',
    },
    summary: {
      fr: "Stratégie digitale et marketing d'influence : recommandations de marque, casting créateurs et concepts de campagne.",
      en: 'Digital and influencer marketing strategy: client decks, campaign ideation, and creator casting.',
    },
    bullets: {
      fr: [
        "Développement de stratégie de la communication digitale et d'influence",
        'Mise en page de recommandations pour différentes marques',
        "Définition d'un concept et d'une campagne",
        "Identification d'influenceurs pertinents",
        "Recherche d'idées de contenu",
      ],
      en: [
        'Developed digital communication and influencer marketing strategies',
        'Designed and formatted strategic pitch decks for multiple brands',
        'Defined creative campaign concepts',
        'Sourced and vetted relevant influencers',
        'Generated editorial and social content ideas',
      ],
    },
    voiceNarrative: {
      fr: "À l'agence Ykone à Tunis, de janvier à avril 2024, j'ai occupé le poste d'Assistante Chargée de Projet en communication digitale et d'influence. J'ai participé à la définition de concepts de campagne, au casting d'influenceurs pertinents, à la recherche d'idées de contenu et à la mise en page des recommandations stratégiques.",
      en: 'At Ykone Agency in Tunis from January to April 2024, I worked as an Assistant Project Coordinator focused on digital and influencer marketing. I helped shape campaign concepts, sourced relevant creators, ideated content, and designed strategic recommendation decks.',
    },
  },
  {
    id: 'groupe-accor',
    category: 'marketing',
    role: {
      fr: 'Assistante Marketing',
      en: 'Marketing Assistant',
    },
    company: 'Groupe ACCOR',
    location: 'Paris',
    period: {
      fr: 'Juin 2023 – Juillet 2023',
      en: 'June 2023 – July 2023',
    },
    summary: {
      fr: 'Activation événementielle pour les hôtels Pullman et coordination transversale des calendriers marketing.',
      en: 'Event activation for Pullman hotels and cross-team marketing campaign calendar coordination.',
    },
    bullets: {
      fr: [
        'Élaboration et mise en œuvre des événements à venir au sein des hôtels Pullman',
        'Gestion de la communication entre les différentes équipes des campagnes en cours',
        'Planification et organisation du calendrier des actions à préparer pour les occasions à venir',
      ],
      en: [
        'Planned and executed upcoming events across Pullman hotels',
        'Managed communication across teams on active marketing campaigns',
        'Structured and maintained the marketing action calendar for upcoming initiatives',
      ],
    },
    voiceNarrative: {
      fr: "Au sein du Groupe ACCOR à Paris en juin et juillet 2023, j'ai été Assistante Marketing pour les hôtels Pullman. J'y ai contribué à la préparation d'événements, à la fluidité de la communication entre équipes et à la planification du calendrier des actions marketing.",
      en: 'At Accor Group in Paris during June and July 2023, I worked as a Marketing Assistant for Pullman hotels, supporting upcoming hotel events, aligning campaign teams, and organizing the marketing action calendar.',
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'efap-paris',
    degree: {
      fr: 'Bachelor en Communication',
      en: 'Bachelor in Communication',
    },
    institution: 'EFAP Paris',
    period: '2022 – 2026',
    detail: {
      fr: '4e année — Spécialisation pilotage de projets, stratégie de communication 360° et production multicanale.',
      en: '4th year — Focus on project management, 360-degree communication strategy, and omnichannel delivery.',
    },
    voiceNarrative: {
      fr: "Je prépare un Bachelor en Communication à l'EFAP Paris de 2022 à 2026, actuellement en quatrième année, avec une approche orientée coordination et pilotage de projets 360.",
      en: 'I am completing a Bachelor in Communication at EFAP Paris from 2022 to 2026, currently in my fourth year with a focus on 360-degree project coordination.',
    },
  },
  {
    id: 'ie-madrid',
    degree: {
      fr: "Année d'échange universitaire",
      en: 'International Exchange Year',
    },
    institution: 'IE University · Madrid',
    period: '2022 – 2023',
    detail: {
      fr: 'Immersion académique internationale en environnement anglophone et hispanophone.',
      en: 'International academic immersion in a bilingual English and Spanish environment.',
    },
    voiceNarrative: {
      fr: "En 2022-2023, j'ai effectué une année d'échange universitaire à IE University à Madrid, ce qui a renforcé ma vision internationale et ma pratique de l'anglais et de l'espagnol.",
      en: 'During 2022–2023, I spent an international exchange year at IE University in Madrid, strengthening my cross-cultural perspective as well as my English and Spanish.',
    },
  },
  {
    id: 'lycee-descartes',
    degree: {
      fr: 'Baccalauréat Français',
      en: 'French Baccalaureate',
    },
    institution: 'Lycée René Descartes',
    period: '2022',
    detail: {
      fr: 'Diplôme obtenu en 2022.',
      en: 'Graduated in 2022.',
    },
    voiceNarrative: {
      fr: "J'ai obtenu mon Baccalauréat français au Lycée René Descartes en 2022.",
      en: 'I earned my French Baccalaureate at Lycée René Descartes in 2022.',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'technical',
    label: {
      fr: 'Compétences techniques',
      en: 'Technical Tools',
    },
    items: {
      fr: ['Photoshop', 'Illustrator', 'InDesign', 'Lightroom', 'Premiere Pro', 'SEO'],
      en: ['Photoshop', 'Illustrator', 'InDesign', 'Lightroom', 'Premiere Pro', 'SEO'],
    },
  },
  {
    id: 'creative',
    label: {
      fr: 'Compétences créatives',
      en: 'Creative Craft',
    },
    items: {
      fr: ['Design graphique', 'Rédaction de contenu', 'Création visuelle'],
      en: ['Graphic design', 'Content copywriting', 'Visual creation'],
    },
  },
  {
    id: 'soft',
    label: {
      fr: 'Qualités personnelles',
      en: 'Core Strengths',
    },
    items: {
      fr: ['Autonomie', "Esprit d'équipe", 'Flexibilité', 'Sens du détail'],
      en: ['Autonomy', 'Team spirit', 'Adaptability', 'Attention to detail'],
    },
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: {fr: 'Français', en: 'French'},
    level: 'C2',
    note: {fr: 'Langue maternelle', en: 'Native'},
  },
  {
    name: {fr: 'Anglais', en: 'English'},
    level: 'C2',
  },
  {
    name: {fr: 'Arabe', en: 'Arabic'},
    level: 'C2',
  },
  {
    name: {fr: 'Espagnol', en: 'Spanish'},
    level: 'B1',
  },
];

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'pitch',
    label: {fr: 'Présentation 45s', en: '45s Elevator Pitch'},
    query: {
      fr: 'Présente-toi en quelques mots',
      en: 'Give me your elevator pitch',
    },
  },
  {
    id: 'publicis',
    label: {fr: 'Publicis · SFR', en: 'Publicis · SFR'},
    query: {
      fr: 'Parle-moi de ton expérience chez Publicis Saatchi',
      en: 'Tell me about Publicis Saatchi',
    },
  },
  {
    id: 'comet',
    label: {fr: 'Comet Meetings', en: 'Comet Meetings'},
    query: {
      fr: 'Quelles étaient tes missions chez Comet Meetings ?',
      en: 'What did you do at Comet Meetings?',
    },
  },
  {
    id: 'ykone',
    label: {fr: 'Agence Ykone', en: 'Ykone Agency'},
    query: {
      fr: 'Parle-moi de ton stage chez Ykone',
      en: 'Tell me about Ykone in Tunis',
    },
  },
  {
    id: 'accor',
    label: {fr: 'Groupe ACCOR', en: 'Accor Group'},
    query: {
      fr: "Qu'as-tu fait chez Accor ?",
      en: 'What did you do at Accor?',
    },
  },
  {
    id: 'skills',
    label: {fr: 'Compétences & Outils', en: 'Skills & Tools'},
    query: {
      fr: 'Quelles sont tes compétences et logiciels ?',
      en: 'What are your skills and tools?',
    },
  },
  {
    id: 'education',
    label: {fr: 'Formation & Madrid', en: 'Education & Madrid'},
    query: {
      fr: 'Quelle est ta formation et ton échange à Madrid ?',
      en: 'Tell me about your education and Madrid',
    },
  },
  {
    id: 'languages',
    label: {fr: 'Langues & Contact', en: 'Languages & Contact'},
    query: {
      fr: 'Quelles langues parles-tu et comment te contacter ?',
      en: 'What languages do you speak and how to contact you?',
    },
  },
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function resolveVoiceQuery(rawQuery: string, locale: Locale): VoiceAnswer {
  const q = normalizeText(rawQuery);

  if (!q) {
    return {
      title: locale === 'fr' ? 'Présentation' : 'Introduction',
      answer: PROFILE.elevatorPitch[locale],
      sectionId: 'profile',
    };
  }

  // Open original PDF command
  if (/(pdf|original|telecharg|download|document)/.test(q)) {
    return {
      title: locale === 'fr' ? 'CV Original PDF' : 'Original PDF CV',
      answer:
        locale === 'fr'
          ? 'Voici le CV original au format PDF. Vous pouvez le consulter ou le télécharger directement.'
          : 'Opening the original PDF CV now. You can inspect or download it directly.',
      action: 'open-pdf',
    };
  }

  // Specific company: Publicis / Saatchi / SFR
  if (/(publicis|saatchi|sfr|plv|black friday|retroplanning|chef de projet)/.test(q)) {
    const exp = EXPERIENCES[0];
    return {
      title: `${exp.role[locale]} · ${exp.company}`,
      answer: exp.voiceNarrative[locale],
      sectionId: 'experience',
      highlightId: exp.id,
    };
  }

  // Specific company: Comet Meetings
  if (/(comet|client|evenement|event|roadmap|restauration|catering|affiche|poster)/.test(q)) {
    const exp = EXPERIENCES[1];
    return {
      title: `${exp.role[locale]} · ${exp.company}`,
      answer: exp.voiceNarrative[locale],
      sectionId: 'experience',
      highlightId: exp.id,
    };
  }

  // Specific company: Ykone / Influence / Tunis
  if (/(ykone|influence|tunis|recommandation|creator|pitch deck)/.test(q)) {
    const exp = EXPERIENCES[2];
    return {
      title: `${exp.role[locale]} · ${exp.company}`,
      answer: exp.voiceNarrative[locale],
      sectionId: 'experience',
      highlightId: exp.id,
    };
  }

  // Specific company: Accor / Pullman
  if (/(accor|pullman|hotel)/.test(q)) {
    const exp = EXPERIENCES[3];
    return {
      title: `${exp.role[locale]} · ${exp.company}`,
      answer: exp.voiceNarrative[locale],
      sectionId: 'experience',
      highlightId: exp.id,
    };
  }

  // General experience overview
  if (/(experience|parcours|travail|stage|mission|carriere|work|job|career|background)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Expériences professionnelles' : 'Professional Experience',
      answer:
        locale === 'fr'
          ? "J'ai quatre expériences complémentaires : Assistante Chef de Projet chez Publicis Saatchi pour SFR, Assistante Expérience Client chez Comet Meetings, Assistante Chargée de Projet en marketing d'influence chez Ykone à Tunis, et Assistante Marketing au sein du Groupe ACCOR pour les hôtels Pullman."
          : 'I bring four complementary experiences: Assistant Project Manager at Publicis Saatchi for SFR, Client Experience Assistant at Comet Meetings, Assistant Project Coordinator in influencer marketing at Ykone in Tunis, and Marketing Assistant at Accor Group for Pullman hotels.',
      sectionId: 'experience',
    };
  }

  // Skills & tools
  if (/(competence|outil|logiciel|adobe|photoshop|illustrator|indesign|lightroom|premiere|seo|skill|tool|software|design|qualite)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Compétences & Outils' : 'Skills & Tools',
      answer:
        locale === 'fr'
          ? "Côté outils techniques, je maîtrise Photoshop, Illustrator, InDesign, Lightroom, Premiere Pro ainsi que le SEO. En créatif, je pratique le design graphique, la rédaction de contenu et la création visuelle, avec une forte autonomie, l'esprit d'équipe, de la flexibilité et le sens du détail."
          : 'On the technical side, I work with Photoshop, Illustrator, InDesign, Lightroom, Premiere Pro, and SEO. Creatively, I specialize in graphic design, content writing, and visual production, backed by autonomy, teamwork, adaptability, and attention to detail.',
      sectionId: 'skills',
    };
  }

  // Education / EFAP / Madrid / Bac
  if (/(formation|etude|ecole|efap|madrid|ie university|descartes|bac|bachelor|education|study|degree|university)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Formation & Parcours académique' : 'Education & Academic Background',
      answer:
        locale === 'fr'
          ? "Je suis en 4e année de Bachelor Communication à l'EFAP Paris (2022–2026), avec une année d'échange universitaire à IE University à Madrid en 2022–2023, après l'obtention du Baccalauréat français au Lycée René Descartes en 2022."
          : 'I am in my fourth year of a Bachelor in Communication at EFAP Paris (2022–2026), including an exchange year at IE University in Madrid in 2022–2023, following my French Baccalaureate at Lycée René Descartes in 2022.',
      sectionId: 'education',
    };
  }

  // Languages
  if (/(langue|parle|francais|anglais|arabe|espagnol|language|speak|english|french|arabic|spanish)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Langues parlées' : 'Languages',
      answer:
        locale === 'fr'
          ? "Je parle quatre langues : français langue maternelle niveau C2, anglais niveau C2, arabe niveau C2 et espagnol niveau B1."
          : 'I speak four languages: native French at C2 level, English at C2 level, Arabic at C2 level, and Spanish at B1 level.',
      sectionId: 'skills',
    };
  }

  // Contact / Location
  if (/(contact|email|mail|telephone|numero|appel|paris|adresse|joindre|reach|phone|location|where)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Coordonnées' : 'Contact Details',
      answer:
        locale === 'fr'
          ? 'Je suis basée à Paris dans le 14e arrondissement. Vous pouvez me contacter par e-mail à sirine.massoussi78@gmail.com ou par téléphone au 06 61 94 63 20.'
          : 'I am based in Paris, 14th arrondissement. You can reach me by email at sirine.massoussi78@gmail.com or by phone at 06 61 94 63 20.',
      sectionId: 'profile',
    };
  }

  // Pitch / Profile / Who are you
  if (/(qui es|presente|profil|resume|about|pitch|who|intro|summary|sirine)/.test(q)) {
    return {
      title: locale === 'fr' ? 'Présentation · Sirine Massoussi' : 'Profile · Sirine Massoussi',
      answer: PROFILE.elevatorPitch[locale],
      sectionId: 'profile',
    };
  }

  // Fallback
  return {
    title: locale === 'fr' ? 'Synthèse du profil' : 'Profile Overview',
    answer:
      locale === 'fr'
        ? "Je n'ai pas identifié un mot-clé précis, mais voici mon résumé : je suis Sirine Massoussi, étudiante en 4e année à l'EFAP Paris, avec des expériences chez Publicis Saatchi, Comet Meetings, Ykone et Accor. Demandez-moi par exemple mes expériences, compétences, langues, formation ou coordonnées."
        : "I didn't catch a specific topic keyword, so here is a quick summary: I am Sirine Massoussi, a 4th-year EFAP Paris student with experience at Publicis Saatchi, Comet Meetings, Ykone, and Accor. Try asking about a specific company, skills, education, languages, or contact details.",
    sectionId: 'profile',
  };
}
