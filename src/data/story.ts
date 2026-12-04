// Narrative content of the home page, told as chapters. The printable CV
// keeps its own, more detailed data in cvData.ts.

export type ChapterId = 'parcours' | 'methode' | 'projets' | 'competences' | 'contact'

export interface Chapter {
  id: ChapterId
  navLabel: string
  title: string
  intro?: string
}

export const chapters: Record<ChapterId, Chapter> = {
  parcours: {
    id: 'parcours',
    navLabel: 'Parcours',
    title: 'Parcours',
    intro: "Des réseaux à Nouakchott jusqu'au frontend d'une plateforme financière à Paris.",
  },
  methode: {
    id: 'methode',
    navLabel: 'Méthode',
    title: 'Méthode',
    intro: "Chaque fonctionnalité passe par les mêmes étapes avant d'arriver en production. Survolez une étape pour voir ce qui s'y passe.",
  },
  projets: {
    id: 'projets',
    navLabel: 'Projets',
    title: 'Projets',
    intro: 'Des applications publiées et utilisées, du mobile au tableau de bord.',
  },
  competences: {
    id: 'competences',
    navLabel: 'Compétences',
    title: 'Compétences et formation',
  },
  contact: {
    id: 'contact',
    navLabel: 'Contact',
    title: 'Contact',
  },
}

export const chapterOrder: ChapterId[] = ['parcours', 'methode', 'projets', 'competences', 'contact']

export const hero = {
  status: 'En poste chez Opensee',
  nameLines: ['Soulé', 'Soumaré'],
  role: 'Frontend Engineer, spécialisé en React, TypeScript et automatisation des tests.',
  intro: "Je développe les interfaces d'une plateforme SaaS de la finance à Paris, et je construis les tests unitaires, d'intégration et E2E qui les gardent fiables d'une version à l'autre.",
  primaryAction: { label: 'Voir le CV', href: '/cv' },
  secondaryAction: { label: 'Me contacter', href: '#contact' },
}

export interface CareerStep {
  period: string
  title: string
  organization: string
  highlights?: string[]
}

// Chronological: the line is drawn from the first step to the latest.
export const career: CareerStep[] = [
  {
    period: '2021 – 2024',
    title: 'Licence Réseaux et Télécommunications',
    organization: 'IUP, Nouakchott',
  },
  {
    period: '2024 – 2026',
    title: 'Master Expert IT, Développement et Big Data',
    organization: 'École IRIS, Paris',
  },
  {
    period: '03/2025 – 08/2025',
    title: 'Développeur mobile et API, freelance',
    organization: 'HudHud Shipping, à distance',
    highlights: ['Deux applications Flutter, client et livreur', "Publication sur Google Play et l'App Store"],
  },
  {
    period: '11/2025 – 06/2026',
    title: 'Frontend Engineer (Testing & Quality), stage',
    organization: 'Opensee, Puteaux',
    highlights: [
      "Réécriture des tests unitaires React après la migration depuis Angular",
      'Réactivation des pipelines CI/CD GitLab',
      'Contribution à la console Settings centralisée',
    ],
  },
  {
    period: '06/2026 – présent',
    title: 'Frontend Engineer, CDI',
    organization: 'Opensee, Puteaux',
    highlights: [
      'Fonctionnalités React/TypeScript sur les produits Opensee',
      'Couverture de tests Vitest et Playwright, frontend et API NestJS',
      'Collaboration avec les équipes backend, DevOps, analytics et IA',
    ],
  },
]

export type StageIcon = 'code' | 'unit' | 'integration' | 'e2e' | 'production'

export interface MethodStage {
  icon: StageIcon
  name: string
  tools: string
  title: string
  description: string
}

export const method: MethodStage[] = [
  {
    icon: 'code',
    name: 'Code',
    tools: 'React, TypeScript',
    title: 'Code',
    description: 'Composants React et TypeScript pour les produits Opensee, pensés dès le départ pour être testables.',
  },
  {
    icon: 'unit',
    name: 'Tests unitaires',
    tools: 'Vitest, RTL',
    title: 'Tests unitaires',
    description: 'Chaque composant est vérifié isolément avec Vitest et React Testing Library, comme lors de la réécriture des tests après la migration depuis Angular.',
  },
  {
    icon: 'integration',
    name: 'Intégration',
    tools: 'Supertest, NestJS',
    title: "Tests d'intégration",
    description: "L'API NestJS est testée côté serveur avec Supertest, pour que le frontend s'appuie sur un contrat stable.",
  },
  {
    icon: 'e2e',
    name: 'Bout en bout',
    tools: 'Playwright',
    title: 'Tests de bout en bout',
    description: "Les parcours utilisateurs sont rejoués dans un vrai navigateur avec Playwright, y compris sur une application d'IA agentique.",
  },
  {
    icon: 'production',
    name: 'Production',
    tools: 'GitLab CI/CD',
    title: 'Production',
    description: "Les pipelines GitLab CI/CD exécutent l'ensemble des tests avant chaque déploiement.",
  },
]

export const skills: { area: string; tools: string }[] = [
  { area: 'Testing', tools: 'Playwright, Vitest, Jest, React Testing Library, Supertest' },
  { area: 'Frontend', tools: 'React, TypeScript, JavaScript, HTML, CSS' },
  { area: 'Backend', tools: 'Node.js, NestJS, Express.js, Spring Boot' },
  { area: 'Outillage', tools: 'GitLab CI/CD, Docker, Git, PostgreSQL' },
  { area: 'Langues', tools: 'Français, anglais' },
]

export const education: { degree: string; school: string }[] = [
  { degree: 'Master Expert IT, Développement et Big Data', school: 'École IRIS, Paris, 2024 – 2026' },
  { degree: 'Licence Réseaux et Télécommunications', school: 'IUP, Nouakchott, 2021 – 2024' },
]

export const contact = {
  intro: 'Une question, un projet ou une opportunité : laissez un message, il arrive directement dans ma boîte mail.',
}
