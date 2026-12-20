export interface Specialty {
  id: string;
  index: string;
  shortLabel: string;
  lead: string;
  title: string;
  summary: string;
  detailedDescription: string;
  tags: string[];
  services: string[];
  technologies: string[];
  benefits: string[];
  iconName: 'shield' | 'code' | 'cpu' | 'gamepad';
  accent: 'wind' | 'mint' | 'indigo' | 'cyan';
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  githubHandle: string;
  githubUrl: string;
  avatarUrl?: string; // Opcional: afegeix './assets/nom.png' si vols posar foto real
  accentColor: string;
}

export interface EcosystemTool {
  id: string;
  name: string;
  shortName: string;
  sectionRef: string;
  tagline: string;
  description: string;
  highlights: string[];
  url: string;
  urlLabel: string;
  iconName: 'figma' | 'trello' | 'github' | 'discord';
  accentHex: string;
}

/**
 * ============================================================================
 * DADES CENTRALITZADES DE CORETHER (EDITABLE EN 1 MINUT)
 * Equip real: César (Ciberseguretat i Webs), Isaac (Hardware), Manel (Videojocs)
 * Repositori GitHub: https://github.com/Corether/corether.github.io
 * ============================================================================
 */
export const CORETHER_DATA = {
  company: {
    name: 'Corether',
    tagline: 'El vent tecnològic que impulsa el teu futur',
    heroBadge: 'CORETHER · SOLUCIONS TECNOLÒGIQUES A MIDA',
    heroSubtitle:
      "Especialistes en ciberseguretat, desenvolupament web, hardware d'alt rendiment i videojocs. La potència d'un nucli tècnic sòlid amb la lleugeresa i velocitat del vent.",
    municipality: 'Manresa, Barcelona',
    address: 'C/ Sant Joan Baptista La Salle, 12 · 08242 Manresa',
    phone: '+34 938 450 210',
    email: 'info@corether.cat',
    website: 'https://corether.github.io',
    githubOrgUrl: 'https://github.com/Corether',
    githubRepoUrl: 'https://github.com/Corether/corether.github.io',
    figmaUrl: 'https://www.figma.com/design/Eu30vc9yhsYPxl8pyKvHVO',
    logoIconSrc: './assets/corether-icon.svg', // Substitueix pel vostre PNG transparent quan el tingueu
    logoHorizontalSrc: './assets/corether-logo-horizontal.svg',
    projectTitle: 'Projecte Intermodular 1 · CFGM Sistemes Microinformàtics i Xarxes',
  },

  navigation: [
    { label: 'Inici', href: '#inici' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Especialitats', href: '#especialitats' },
    { label: 'Equip', href: '#equip' },
    { label: 'Metodologia', href: '#metodologia' },
    { label: 'Contacte', href: '#contacte' },
  ],

  tickerLines: [
    'CORETHER ✦ CIBERSEGURETAT ✦ DESENVOLUPAMENT WEB ✦ HARDWARE ✦ VIDEOJOCS ✦ VENT I ÈTER ✦ ',
    'FIGMA DESIGN SYSTEM ✦ REACT BITS 60FPS ✦ CORETHER.GITHUB.IO ✦ TRELLO KANBAN ✦ INNOVACIÓ IT ✦ ',
  ],

  about: {
    sectionIndex: '01 // SOBRE CORETHER',
    title: 'Un nucli tècnic sòlid. Una experiència lleugera.',
    manifesto:
      "Corether neix com una empresa tecnològica versàtil especialitzada en quatre pilars complementaris: ciberseguretat, desenvolupament web modern, hardware a mida i creació de videojocs.",
    secondaryCopy:
      "Fusionem el rigor d'un nucli d'enginyeria (Core) amb la fluïdesa de l'aire (Ether). Amb en César, l'Isaac i en Manel treballem de forma col·laborativa a Figma, Trello, GitHub i Discord per lliurar solucions ràpides, segures i memorables.",
    metrics: [
      {
        value: '04',
        label: 'Especialitats',
        detail: 'Ciberseguretat, Webs, Hardware i Videojocs',
      },
      {
        value: '03',
        label: 'Responsables',
        detail: 'César, Isaac i Manel coordinats en equip',
      },
      {
        value: '99.9%',
        label: 'Fiabilitat',
        detail: 'Seguretat, diagnòstic i control de versions',
      },
      {
        value: '60fps',
        label: 'Rendiment Fluid',
        detail: 'Tant en webs animades com en videojocs',
      },
    ],
  },

  specialties: [
    {
      id: 'ciberseguretat',
      index: '01 // CIBERSEGURETAT',
      shortLabel: '01 · Ciberseguretat',
      lead: 'César',
      title: 'Ciberseguretat i Protecció de Dades',
      summary:
        "Auditories de vulnerabilitats, instal·lació i manteniment de tallafocs perimetrals (pfSense/Fortinet), còpies 3-2-1 automatitzades i compliment normatiu RGPD.",
      detailedDescription:
        "Àrea liderada per en César. Blindem els actius digitals de la teva organització amb una estratègia integral de prevenció, detecció i resposta davant amenaces informàtiques.",
      tags: ['Auditories', 'Tallafocs pfSense', 'Backups 3-2-1', 'RGPD'],
      services: [
        "Auditories de seguretat i anàlisi periòdic de vulnerabilitats en xarxes i equips",
        "Instal·lació, configuració i manteniment de tallafocs (pfSense, Fortinet, VPN WireGuard)",
        "Sistema de còpies de seguretat encriptades automàtiques (regla 3-2-1)",
        "Hardening de sistemes, protecció anti-ransomware i bones pràctiques RGPD",
      ],
      technologies: ['pfSense', 'WireGuard VPN', 'Wazuh SIEM', 'BorgBackup', 'Cloudflare Zero Trust'],
      benefits: [
        'Reducció dràstica del risc de pèrdua de dades i ciberatacs',
        'Compliment amb el Reglament General de Protecció de Dades (RGPD)',
        'Recuperació àgil davant qualsevol incident crític',
      ],
      iconName: 'shield',
      accent: 'wind',
      featured: true,
    },
    {
      id: 'desenvolupament-web',
      index: '02 // DESENVOLUPAMENT WEB',
      shortLabel: '02 · Webs',
      lead: 'César',
      title: 'Desenvolupament Web i Experiències Digitals',
      summary:
        "Disseny UI/UX col·laboratiu a Figma, webs corporatives modernes amb animacions fluides, botigues e-commerce, aplicacions web i desplegament continu.",
      detailedDescription:
        "Àrea liderada per en César. Convertim la identitat de cada empresa en webs ràpides, responsives i visuals, des del sistema de disseny a Figma fins a producció a GitHub Pages o cloud.",
      tags: ['UI/UX Figma', 'React / Vite', 'React Bits', 'SEO & 60fps'],
      services: [
        "Disseny d'interfícies, sistemes de variables i prototips interactius a Figma",
        "Desenvolupament de webs corporatives animades a 60fps amb React i Tailwind",
        "Botigues en línia (e-commerce), landing pages i panells d'administració",
        "Optimització SEO, rendiment i desplegament automàtic amb GitHub Actions",
      ],
      technologies: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
      benefits: [
        'Imatge corporativa impactant que diferencia la marca',
        'Adaptació impecable a mòbil, tauleta i escriptori (100% responsive)',
        'Codi modular, net i fàcil d’escalar en el futur',
      ],
      iconName: 'code',
      accent: 'mint',
    },
    {
      id: 'hardware',
      index: '03 // HARDWARE',
      shortLabel: '03 · Hardware',
      lead: 'Isaac',
      title: 'Hardware, Muntatge i Manteniment d’Equips',
      summary:
        "Muntatge de PCs i estacions de treball a mida, diagnòstic i reparació de components, optimització tèrmica, ampliacions de rendiment i suport tècnic.",
      detailedDescription:
        "Àrea liderada per l'Isaac. Assessorament, ensamblatge professional i manteniment de maquinari per a oficines, creadors de contingut, servidors locals i equips gaming.",
      tags: ['PCs a Mida', 'Diagnòstic', 'Reparació', 'Optimització'],
      services: [
        "Muntatge professional d'estacions de treball, PCs gaming i equips d'oficina a mida",
        "Diagnòstic precís d'avaries, substitució de components i recuperació d'equips",
        "Manteniment preventiu, neteja interna, canvi de pasta tèrmica i gestió de cablejat",
        "Ampliacions de memòria RAM, SSD NVMe, targetes gràfiques i refrigeració",
      ],
      technologies: ['Workstations Custom', 'Diagnòstic BIOS/UEFI', 'NVMe / RAID', 'Refrigeració Líquida', 'Benchmarks'],
      benefits: [
        'Equips equilibrats sense colls d’ampolla adaptats a cada pressupost',
        'Més vida útil i estabilitat tèrmica per a tot el parc informàtic',
        'Servei ràpid de diagnòstic i reparació sense sorpreses',
      ],
      iconName: 'cpu',
      accent: 'indigo',
    },
    {
      id: 'videojocs',
      index: '04 // VIDEOJOCS',
      shortLabel: '04 · Videojocs',
      lead: 'Manel',
      title: 'Desenvolupament de Videojocs i Interactivitat',
      summary:
        "Creació de videojocs 2D i 3D, programació de mecàniques i física, prototipatge jugable, optimització gràfica i projectes de gamificació interactiva.",
      detailedDescription:
        "Àrea liderada per en Manel. Donem vida a mons interactius, prototips jugables i experiències gamificades combinant programació sòlida, art digital i rendiment fluid.",
      tags: ['2D / 3D', 'Game Dev', 'Prototipatge', 'Gamificació'],
      services: [
        "Disseny de nivells, mecàniques de joc (gameplay) i sistemes d'interacció 2D/3D",
        "Programació de lògica de videojocs, IA d'enemics, càmeres i interfícies HUD",
        "Integració d'sprites, animacions, shaders, àudio i efectes visuals",
        "Optimització de rendiment, control de versions i proves QA jugables",
      ],
      technologies: ['Unity / Godot', 'C# / C / GDScript', 'Pixel Art & 3D', 'Shaders GLSL', 'Git LFS'],
      benefits: [
        'Prototips jugables ràpids per validar idees des del primer dia',
        'Experiències interactives i gamificades que enganxen l’usuari',
        'Arquitectura neta preparada per publicar a PC, web o mòbil',
      ],
      iconName: 'gamepad',
      accent: 'cyan',
      featured: true,
    },
  ] as Specialty[],

  team: [
    {
      id: 'cesar',
      initials: 'CE',
      name: 'César',
      role: 'Responsable de Ciberseguretat i Webs',
      specialty: 'Ciberseguretat i Desenvolupament Web',
      bio: "Lidera la protecció d'infraestructures, auditories de seguretat i tallafocs, així com el disseny a Figma i el desenvolupament de webs modernes i animades.",
      githubHandle: 'Corether/corether.github.io',
      githubUrl: 'https://github.com/Corether/corether.github.io',
      accentColor: '#38BDF8',
    },
    {
      id: 'isaac',
      initials: 'IS',
      name: 'Isaac',
      role: 'Responsable de Hardware',
      specialty: 'Hardware, Muntatge i Reparació',
      bio: "Especialista en arquitectura de maquinari, configuració i muntatge d'equips a mida, diagnòstic de components, refrigeració i manteniment tècnic.",
      githubHandle: 'github.com/Corether',
      githubUrl: 'https://github.com/Corether',
      accentColor: '#818CF8',
    },
    {
      id: 'manel',
      initials: 'MA',
      name: 'Manel',
      role: 'Responsable de Videojocs',
      specialty: 'Desenvolupament de Videojocs',
      bio: "Encarregat del disseny i programació de videojocs 2D/3D, mecàniques jugables, integració gràfica, optimització de rendiment i experiències interactives.",
      githubHandle: 'github.com/Corether',
      githubUrl: 'https://github.com/Corether',
      accentColor: '#5EEAD4',
    },
  ] as TeamMember[],

  ecosystem: [
    {
      id: 'figma',
      name: 'Figma — Disseny Col·laboratiu',
      shortName: 'Figma',
      sectionRef: 'APARTAT 7 · DISSENY WEB',
      tagline: 'Variables, Auto Layout, Components i Hi-Fi abans del codi',
      description:
        "En César, l'Isaac i en Manel treballem en temps real sobre el mateix fitxer Figma amb Variables natives (Vent i Èter), wireframes UX, components reutilitzables i pantalles Desktop/Mobile verificades.",
      highlights: [
        '4 col·leccions de Figma Variables sincronitzades 1:1 amb CSS',
        'Components mestres amb variants (Navbar, Buttons, Cards, Footer)',
        'Especificació completa de Motion & React Bits documentada',
      ],
      url: 'https://www.figma.com/design/Eu30vc9yhsYPxl8pyKvHVO',
      urlLabel: 'Obrir fitxer Figma',
      iconName: 'figma',
      accentHex: '#38BDF8',
    },
    {
      id: 'trello',
      name: 'Trello — Gestió Àgil Kanban',
      shortName: 'Trello',
      sectionRef: 'APARTATS 2 I 3 · TASQUES',
      tagline: 'Flux organitzat en 5 columnes transparents amb el professorat',
      description:
        "Planifiquem cada fase del projecte al tauler «Projecte 1: Definició i identitat corporativa de l'empresa» amb visibilitat total sobre responsabilitats, subtasques i estat d'avenç.",
      highlights: [
        'Estructura estricta de 5 columnes: Backlog → Pendents → En Curs → Revisió → Acabades',
        'Assignació clara entre César, Isaac i Manel per a cada entregable',
        'Accés complet per a tot l’equip i seguiment directe del professor',
      ],
      url: '#contacte',
      urlLabel: 'Veure flux de treball ↓',
      iconName: 'trello',
      accentHex: '#5EEAD4',
    },
    {
      id: 'github',
      name: 'GitHub Organization & Pages',
      shortName: 'GitHub',
      sectionRef: 'APARTATS 5 I 8 · CODI I DEPLOY',
      tagline: 'Repositori oficial Corether/corether.github.io amb CI/CD',
      description:
        "Tot el codi font de la web corporativa viu al repositori oficial de l'organització Corether a GitHub, amb commits ordenats i desplegament automàtic a corether.github.io.",
      highlights: [
        'Repositori oficial: github.com/Corether/corether.github.io',
        'Desplegament automatitzat a GitHub Pages amb cada git push a main',
        'Arquitectura modular Vite + React + TypeScript + React Bits',
      ],
      url: 'https://github.com/Corether/corether.github.io',
      urlLabel: 'Obrir repositori GitHub',
      iconName: 'github',
      accentHex: '#818CF8',
    },
    {
      id: 'discord',
      name: 'Discord — Comunicació Interna',
      shortName: 'Discord',
      sectionRef: 'APARTAT 4 · COMUNICACIÓ',
      tagline: 'Servidor estructurat per categories i canals de treball',
      description:
        "Centralitzem la comunicació síncrona i asíncrona de l'equip en un servidor de Discord dedicat amb canals específics per a anuncis, ciberseguretat/web, hardware, videojocs i reunions de veu.",
      highlights: [
        'Categories clares: Informació, Gestió, Disseny Figma, Desenvolupament i Veu',
        'Integració de notificacions de GitHub i enllaços ràpids a Trello/Figma',
        'Registre ordenat de decisions tècniques i revisió de tasques',
      ],
      url: '#contacte',
      urlLabel: 'Contactar amb l’equip ↓',
      iconName: 'discord',
      accentHex: '#22D3EE',
    },
  ] as EcosystemTool[],
};
