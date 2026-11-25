import { Localized } from '../services/translation.service';

export const PROFILE = {
  name: 'Djiby Thioub',
  email: 'thioubdjiby96@gmail.com',
  phone: '+221 77 549 07 34',
  phoneHref: 'tel:+221775490734',
  cv: 'assets/CV_Djiby_Thioub.pdf',
  socials: [
    { label: 'GitHub', url: 'https://github.com/B-batman12thy' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/djiby-thioub-583880169/' },
    { label: 'X', url: 'https://x.com/djibythioub' },
    { label: 'YouTube', url: 'https://www.youtube.com/@All_mightyDev' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@all_mightydev' }
  ],
  youtube: 'https://www.youtube.com/@All_mightyDev',
  tiktok: 'https://www.tiktok.com/@all_mightydev'
};

export const STATS = [
  { value: '7+', key: 'stat.years' },
  { value: '30+', key: 'stat.projects' },
  { value: '20+', key: 'stat.clients' }
];

export const ROLES: Localized[] = [
  { fr: 'Tech Lead', en: 'Tech Lead' },
  { fr: 'Ingénieur Backend Senior', en: 'Senior Backend Engineer' },
  { fr: 'Architecte SaaS', en: 'SaaS Architect' },
  { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' }
];

export interface Experience {
  period: Localized;
  role: Localized;
  company: string;
  type?: Localized;
  summary: Localized;
  highlights: Localized[];
  stack: string[];
}

const PART_TIME: Localized = { fr: 'Temps partiel', en: 'Part-time' };

export const EXPERIENCES: Experience[] = [
  {
    period: { fr: 'Oct. 2025 — Aujourd’hui', en: 'Oct 2025 — Present' },
    role: { fr: 'Tech Lead — Web & Mobile', en: 'Tech Lead — Web & Mobile' },
    company: 'Cuberfit',
    summary: {
      fr: 'Pilotage de l’architecture technique et du développement backend d’une plateforme SaaS en production, servie sur le web et le mobile.',
      en: 'Leading technical architecture and backend development for a production SaaS platform serving web and mobile apps.'
    },
    highlights: [
      { fr: 'Conception de services backend modulaires et d’API REST avec NestJS, TypeScript et Prisma.', en: 'Designing modular backend services and REST APIs with NestJS, TypeScript and Prisma.' },
      { fr: 'Intégration des paiements Wave et Orange Money : flux de transactions et validation des statuts.', en: 'Integrating Wave and Orange Money payments: transaction workflows and status validation.' },
      { fr: 'Authentification, autorisations, sécurité des API et traitements asynchrones avec Redis et BullMQ.', en: 'Authentication, authorization, API security and async processing with Redis and BullMQ.' },
      { fr: 'Livraison de bout en bout, revues de code et publication des apps sur Google Play et l’App Store.', en: 'End-to-end delivery, code reviews and app releases on Google Play and the App Store.' }
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Docker', 'Next.js', 'Flutter']
  },
  {
    period: { fr: 'Fév. 2025 — Août 2025', en: 'Feb 2025 — Aug 2025' },
    role: { fr: 'Software Engineer — Évaluation de code IA', en: 'Software Engineer — AI Code Evaluation' },
    company: 'Turing',
    summary: {
      fr: 'Évaluation de code généré par IA : exactitude, sécurité, maintenabilité et préparation à la production.',
      en: 'Evaluating AI-generated code for correctness, security, maintainability and production readiness.'
    },
    highlights: [
      { fr: 'Revue d’implémentations frontend et backend selon les bonnes pratiques d’ingénierie.', en: 'Reviewed frontend and backend implementations against engineering best practices.' },
      { fr: 'Détection de cas limites, vulnérabilités, problèmes de performance et faiblesses d’architecture.', en: 'Identified edge cases, vulnerabilities, performance issues and architectural weaknesses.' },
      { fr: 'Retours techniques structurés pour améliorer la qualité du code généré.', en: 'Provided structured technical feedback to improve generated code quality.' }
    ],
    stack: ['TypeScript', 'Node.js', 'NestJS', 'React', 'PostgreSQL']
  },
  {
    period: { fr: 'Fév. 2024 — Oct. 2025', en: 'Feb 2024 — Oct 2025' },
    role: { fr: 'Lead Développeur Full-Stack', en: 'Lead Full-Stack Developer' },
    company: 'Yoon Inc.',
    type: PART_TIME,
    summary: {
      fr: 'Direction du développement full-stack d’une plateforme SaaS : architecture, API et données.',
      en: 'Led full-stack development of a SaaS platform: architecture, APIs and data.'
    },
    highlights: [
      { fr: 'Conception d’API REST et de services backend pour plusieurs applications clientes.', en: 'Designed REST APIs and backend services for multiple client applications.' },
      { fr: 'Définition de l’architecture, des responsabilités des services et des modèles de données.', en: 'Defined application architecture, service responsibilities and data models.' },
      { fr: 'Optimisation des schémas et requêtes PostgreSQL ; renforcement des tests (Jest, Jasmine, Karma).', en: 'Optimised PostgreSQL schemas and queries; strengthened testing (Jest, Jasmine, Karma).' },
      { fr: 'Déploiements via CI/CD et environnements cloud.', en: 'Deployments through CI/CD pipelines and cloud environments.' }
    ],
    stack: ['Node.js', 'NestJS', 'Express', 'TypeScript', 'PostgreSQL', 'Angular', 'React']
  },
  {
    period: { fr: 'Oct. 2024 — Mars 2025', en: 'Oct 2024 — Mar 2025' },
    role: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
    company: 'Socium',
    type: PART_TIME,
    summary: {
      fr: 'Développement de fonctionnalités Angular connectées aux API NestJS de la plateforme SIRH.',
      en: 'Built Angular features integrated with NestJS backend APIs for the HRIS platform.'
    },
    highlights: [
      { fr: 'Intégration d’API REST et de services tiers, transformation des données et gestion des erreurs.', en: 'Integrated REST APIs and third-party services, with data transformation and error handling.' },
      { fr: 'Tests automatisés frontend et backend avec Jasmine, Karma et Jest.', en: 'Automated frontend and backend tests with Jasmine, Karma and Jest.' },
      { fr: 'Débogage, fiabilisation et participation aux déploiements CI/CD.', en: 'Debugging, reliability improvements and CI/CD deployments.' }
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker']
  },
  {
    period: { fr: 'Janv. 2023 — Janv. 2025', en: 'Jan 2023 — Jan 2025' },
    role: { fr: 'Ingénieur Full-Stack', en: 'Full-Stack Engineer' },
    company: 'Tooshare',
    summary: {
      fr: 'Développement et maintenance de fonctionnalités applicatives avec Angular, NestJS et Express.',
      en: 'Developed and maintained application features with Angular, NestJS and Express.'
    },
    highlights: [
      { fr: 'Conception d’API REST au service des besoins métier et des intégrations frontend.', en: 'Designed REST APIs supporting business needs and frontend integrations.' },
      { fr: 'Schémas PostgreSQL, requêtes SQL et couches d’accès aux données avec Prisma et TypeORM.', en: 'PostgreSQL schemas, SQL queries and data access layers with Prisma and TypeORM.' },
      { fr: 'Validation des données, authentification, autorisations et gestion des erreurs.', en: 'Data validation, authentication, authorization and error handling.' }
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma']
  }
];

export const EDUCATION = {
  degree: { fr: 'Master en Génie Logiciel', en: "Master's Degree in Software Engineering" } as Localized,
  school: 'ISI — Institut Supérieur d’Informatique',
  languages: { fr: 'Français · Anglais (courant)', en: 'French · English (fluent)' } as Localized
};

export const SKILLS: { group: Localized; items: string[] }[] = [
  { group: { fr: 'Backend', en: 'Backend' }, items: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'REST', 'GraphQL', 'Redis', 'BullMQ'] },
  { group: { fr: 'Données', en: 'Data' }, items: ['PostgreSQL', 'MongoDB', 'SQL', 'Prisma', 'TypeORM'] },
  { group: { fr: 'Frontend & Mobile', en: 'Frontend & Mobile' }, items: ['Angular', 'React', 'Next.js', 'React Native', 'Expo', 'Flutter'] },
  { group: { fr: 'Sécurité', en: 'Security' }, items: ['Auth', 'RBAC', 'JWT', 'Rate limiting', 'Validation'] },
  { group: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' }, items: ['AWS', 'Azure', 'Docker', 'GitHub Actions', 'Jenkins', 'Linux'] },
  { group: { fr: 'Intégrations', en: 'Integrations' }, items: ['Wave', 'Orange Money', 'Firebase', 'Cloudinary', 'Webhooks'] },
  { group: { fr: 'Tests & qualité', en: 'Testing & quality' }, items: ['Jest', 'Jasmine', 'Karma', 'Postman', 'Swagger', 'SonarQube'] },
  { group: { fr: 'IA', en: 'AI' }, items: ['Évaluation de code IA', 'OpenAI API', 'Claude API', 'RAG'] }
];

export type Category = 'saas' | 'web' | 'mobile';

export const CATEGORIES: { id: Category | 'all'; label: Localized }[] = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'saas', label: { fr: 'SaaS', en: 'SaaS' } },
  { id: 'web', label: { fr: 'Web', en: 'Websites' } },
  { id: 'mobile', label: { fr: 'Mobile', en: 'Mobile' } }
];

export interface Project {
  title: string;
  category: Category;
  role: Localized;
  year: string;
  ongoing?: boolean;
  url: string;
  image: string;
  stack: string[];
  description: Localized;
}

export const PROJECTS: Project[] = [
  {
    title: 'Socium',
    category: 'saas',
    role: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
    year: '2024',
    url: 'https://socium.link/',
    image: 'assets/socium.jpeg',
    stack: ['Angular', 'TypeScript', 'RxJS'],
    description: {
      fr: 'Plateforme SIRH moderne : gestion des collaborateurs, des utilisateurs et tableaux de bord analytiques en temps réel.',
      en: 'Modern HRIS platform: employee and user management with real-time analytics dashboards.'
    }
  },
  {
    title: 'Tooshare',
    category: 'saas',
    role: { fr: 'Ingénieur Full-Stack', en: 'Full-Stack Engineer' },
    year: '2023',
    url: 'https://www.tooshare.com/',
    image: 'assets/tooshare.jpg',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    description: {
      fr: 'Plateforme de partage et de collaboration avec un système de permissions avancé.',
      en: 'Sharing and collaboration platform with an advanced permission system.'
    }
  },
  {
    title: 'Cuberfit',
    category: 'mobile',
    role: { fr: 'Tech Lead', en: 'Tech Lead' },
    year: '2024',
    ongoing: true,
    url: 'https://www.cuberfit.com',
    image: 'assets/cuberfit.webp',
    stack: ['Flutter', 'Next.js', 'NestJS'],
    description: {
      fr: 'Application de suivi sportif : géolocalisation, statistiques détaillées et défis communautaires.',
      en: 'Fitness tracking app: geolocation, detailed statistics and community challenges.'
    }
  },
  {
    title: 'Jaangal',
    category: 'web',
    role: { fr: 'Développeur', en: 'Developer' },
    year: '2024',
    url: 'https://app-demo.jaangal.com/',
    image: 'assets/jaangal.png',
    stack: ['Next.js', 'PostgreSQL', 'Prisma'],
    description: {
      fr: 'Plateforme edtech offrant aux élèves et étudiants un réseau social dédié à l’apprentissage.',
      en: 'Edtech platform giving pupils and students a social network built around learning.'
    }
  },
  {
    title: 'RSTB',
    category: 'web',
    role: { fr: 'Développeur Front-End', en: 'Front-End Developer' },
    year: '2025',
    url: 'https://rstb-link.com/',
    image: 'assets/rstb.webp',
    stack: ['Angular', 'SCSS'],
    description: {
      fr: 'Site vitrine responsive, optimisé pour la performance et le référencement.',
      en: 'Responsive corporate website optimised for performance and SEO.'
    }
  },
  {
    title: 'Daara Academy',
    category: 'web',
    role: { fr: 'Développeur', en: 'Developer' },
    year: '2023',
    url: 'https://daaraacademy.com/',
    image: 'assets/daaara-academy.png',
    stack: ['React', 'Firebase'],
    description: {
      fr: 'Plateforme éducative gamifiée pour apprendre la programmation à travers des défis interactifs.',
      en: 'Gamified learning platform to learn programming through interactive challenges.'
    }
  },
  {
    title: 'Denkane',
    category: 'mobile',
    role: { fr: 'Développeur Backend', en: 'Backend Developer' },
    year: '2023',
    url: 'https://denkane.sn',
    image: 'assets/denkane.jpg',
    stack: ['Ionic', 'Angular', 'Capacitor'],
    description: {
      fr: 'Refonte de l’application mobile de gestion des transactions financières.',
      en: 'Redesign of the mobile app for managing financial transactions.'
    }
  }
];

