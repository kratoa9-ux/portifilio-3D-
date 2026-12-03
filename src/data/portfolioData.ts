export interface MarqueeItem {
  id: string;
  src: string;
  alt: string;
}

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  startingRate: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  name: string;
  summary: string;
  deliverables: string[];
  liveUrl: string;
  liveLabel?: string;
  col1Images: [string, string];
  col2Image: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export const CREATOR_PROFILE = {
  brandShort: 'aziz',
  fullName: 'Mohamed Aziz Maghraoui',
  role: 'Full-Stack Developer — React / Next.js / Laravel / Node.js / Spring Boot',
  shortRole: 'Full-Stack & 3D Creator',
  location: 'Manouba, Tunisia',
  email: 'kratoa9@gmail.com',
  phone: '+216 50 702 369',
  portfolioUrl: 'https://medazizmaghraoui.netlify.app',
  linkedinUrl: 'https://linkedin.com/in/med-aziz-maghraoui',
  githubUrl: 'https://github.com/virus69maker',
  cvPdfUrl: '/assets/aistudio/CV_Mohamed_Aziz_Maghraoui_Fintrix_Link_Avant_Nom_ea8e85ed.pdf',
  portraitUrl: '/assets/aistudio/aziz_hero_head.png',
  education: {
    degree: "Licence en Génie Logiciel et Systèmes d'Information",
    institution: 'Faculté des Sciences de Sidi Bouzid (FSTSBZ)',
    year: '2026',
    honors: 'Mention Très Bien',
  },
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Fluent' },
    { name: 'English', level: 'B2 Professional' },
  ],
  certifications: [
    'Cisco · Ethical Hacker + CTF Challenge (2025)',
    'Microsoft · Defender XDR & Document Intelligence (2025)',
    'OPSWAT · Critical Infrastructure Protection ICIP (2025)',
    'TryHackMe · Practical Cybersecurity Training (2025)',
    'Hack The Box · Practical Cybersecurity Training (2025)',
    'Great Learning · Network & Cyber Security Threats (2021)',
  ],
  experiences: [
    {
      role: 'Full-Stack Developer',
      company: 'TAC-TIC',
      period: 'Jan 2026 – May 2026',
      summary:
        'Built Laravel & Node.js/Express REST APIs, React & Tailwind CSS interfaces, optimized PostgreSQL/MySQL schemas, and containerized deployments with Docker.',
    },
    {
      role: 'Freelance Full-Stack Developer',
      company: 'Tala',
      period: '2024 – 2025',
      summary:
        'Delivered custom PHP/SQL web applications end-to-end with third-party API integrations, authentication, and role-based access control.',
    },
  ] as ExperienceItem[],
};

export const ABOUT_DECOR_IMAGES = {
  moon: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: '3D Moon Sculpture',
  },
  objectLeft: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D Geometric Object',
  },
  lego: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: '3D Modular Block',
  },
  groupRight: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D Abstract Composition',
  },
};

export const MARQUEE_GIF_URLS: string[] = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const MARQUEE_ROW_1: MarqueeItem[] = MARQUEE_GIF_URLS.slice(0, 11).map((src, idx) => ({
  id: `r1-${idx}`,
  src,
  alt: `3D & motion showcase preview ${idx + 1}`,
}));

export const MARQUEE_ROW_2: MarqueeItem[] = MARQUEE_GIF_URLS.slice(11).map((src, idx) => ({
  id: `r2-${idx}`,
  src,
  alt: `3D & motion showcase preview ${idx + 12}`,
}));

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Full-Stack Web Apps',
    description:
      'End-to-end web applications and REST APIs built with React 19, Next.js, TypeScript, Laravel 12, Node.js/Express, and Spring Boot.',
    startingRate: 'React · Laravel · Spring',
  },
  {
    number: '02',
    name: '3D & Interactive UI',
    description:
      'Responsive interfaces combining Three.js, Framer Motion, Tailwind CSS, Vue.js, and Flutter for memorable product experiences.',
    startingRate: 'Three.js · Motion · Vite',
  },
  {
    number: '03',
    name: 'SaaS & Databases',
    description:
      'Multi-tenant SaaS architectures with PostgreSQL v17, Supabase (Auth, RLS, migrations), MySQL query optimization, and Docker containers.',
    startingRate: 'PostgreSQL · Supabase',
  },
  {
    number: '04',
    name: 'AI & LLM Integration',
    description:
      'Production LLM workflows, real-time budget & productivity assistants, TypeScript Edge Functions, and usage analytics tracking.',
    startingRate: 'LLM · Edge Functions',
  },
  {
    number: '05',
    name: 'Security & Auth',
    description:
      'Application hardening with JWT, Keycloak, RBAC access control, OWASP Top 10 practices, and ethical-hacking-tested APIs.',
    startingRate: 'JWT · Keycloak · OWASP',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fintrix',
    number: '01',
    category: 'SaaS · FinTech · Live',
    name: 'Fintrix',
    summary:
      'Intelligent multi-tenant SaaS financial management platform for SMEs and individuals with logical data isolation, Keycloak/JWT RBAC authorization, real-time LLM budget assistant, full action traceability, and Docker deployment.',
    deliverables: [
      'Java · Spring Boot',
      'PHP · Laravel 12',
      'PostgreSQL · Tailwind CSS · Docker',
      'Keycloak · JWT · LLM',
    ],
    liveUrl: 'https://fintrixxx.netlify.app',
    liveLabel: 'Open Fintrix Live',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    id: 'nexora-ai',
    number: '02',
    category: 'AI Platform · Supabase · 2026',
    name: 'NEXORA AI',
    summary:
      'AI tools platform and usage-tracking backend built on Supabase. Designed PostgreSQL 17 schemas (profiles, ai_tools, usage_events) with foreign-key indexing, per-user Row-Level Security (RLS), and a JWT-protected TypeScript ai-generate Edge Function.',
    deliverables: [
      'TypeScript · Supabase',
      'PostgreSQL 17 · SQL',
      'Row-Level Security (RLS)',
      'Edge Functions · JWT',
    ],
    liveUrl: 'https://github.com/virus69maker',
    liveLabel: 'View GitHub Profile',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    id: 'maghraoui-restau',
    number: '03',
    category: 'Web App · E-Commerce · 2026',
    name: 'Maghraoui Restau',
    summary:
      'Interactive restaurant ordering web application featuring a product carousel, categorized menu, shopping cart, combos & beverages, multi-location store hours section, smooth interface animations, and responsive contact form deployed on Netlify.',
    deliverables: [
      'React 19 · JavaScript ES6+',
      'Vite · Modern CSS',
      'Interactive Cart & Combos',
      'Netlify Live',
    ],
    liveUrl: 'https://restaumaghraoui.netlify.app',
    liveLabel: 'Open Maghraoui Restau',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];
