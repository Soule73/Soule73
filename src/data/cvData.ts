import { personal } from '../lib/personal'

// Data of the printable CV (/cv). It must fit one A4 page: keep bullets short.

export type ContactKind = 'phone' | 'email' | 'location' | 'website'

export interface Contact {
    kind: ContactKind
    label: string
    value: string
}

export interface Experience {
    jobTitle: string
    company: string
    location: string
    period: string
    description: string[]
}

export interface Education {
    degree: string
    school: string
    location: string
    period: string
}

export interface SkillGroup {
    area: string
    items: string
}

export interface Language {
    name: string
    level: string
}

export interface CVData {
    name: string
    title: string
    profile: string
    availableFrom?: string
    contact: Contact[]
    experience: Experience[]
    education: Education[]
    skills: SkillGroup[]
    languages: Language[]
    qualities: string[]
}

const contact: Contact[] = [
    { kind: 'location', label: 'Localisation', value: personal.location },
    { kind: 'email', label: 'E-mail', value: personal.email },
    { kind: 'phone', label: 'Téléphone', value: personal.phone },
    { kind: 'website', label: 'LinkedIn', value: personal.linkedin.display },
    { kind: 'website', label: 'GitHub', value: `github.com/${personal.github.user}` },
    { kind: 'website', label: 'Portfolio', value: personal.siteUrl.replace('https://', '') },
]

export const cvData: CVData = {
    name: personal.name,
    title: personal.title,
    profile: "Frontend Engineer chez Opensee (Fintech SaaS), spécialisé en React, TypeScript et Testing Automation. Expérience sur des applications SaaS : architecture de tests (unitaires, E2E, intégration), développement frontend React/TypeScript, pipelines CI/CD GitLab et API NestJS.",
    // Empty values (e.g. an unset env var) are not shown.
    contact: contact.filter((item) => item.value),
    experience: [
        {
            jobTitle: "Frontend Engineer - CDI",
            company: "Opensee",
            location: "Puteaux, France",
            period: "06/2026 - présent",
            description: [
                "Poursuite au sein de l'équipe frontend suite au stage - développement de fonctionnalités React/TypeScript sur les produits Opensee",
                "Maintien et évolution de la couverture de tests (Vitest, Playwright) sur les applications frontend et l'API NestJS",
                "Collaboration transversale avec les équipes backend, DevOps, analytics et IA dans un environnement Agile",
            ],
        },
        {
            jobTitle: "Frontend Engineer (Testing & Quality) - Stage",
            company: "Opensee",
            location: "Puteaux, France",
            period: "11/2025 - 06/2026",
            description: [
                "Réécriture complète des tests unitaires React (migration Angular vers React) et réactivation des pipelines CI/CD GitLab",
                "Tests unitaires (Vitest) et E2E (Supertest, Playwright) sur un backend NestJS et une application frontend IA Agentique",
                "Contribution au développement d'une console Settings centralisée pour les produits Opensee",
            ],
        },
        {
            jobTitle: "Développeur Mobile et API - Freelance",
            company: "HudHud Shipping",
            location: "Remote",
            period: "03/2025 - 08/2025",
            description: [
                "Développement de deux applications mobiles Flutter (client et livreur)",
                "Publication sur Google Play Store et App Store avec déploiement cloud",
            ],
        },
    ],
    education: [
        {
            degree: "Master, Expert IT, Développement & Big Data",
            school: "École IRIS",
            location: "Paris, France",
            period: "2024 - 2026",
        },
        {
            degree: "Licence Réseaux et Télécommunications",
            school: "Institut Universitaire Professionnel (IUP)",
            location: "Nouakchott, Mauritanie",
            period: "2021 - 2024",
        },
    ],
    skills: [
        { area: "Testing & QA", items: "Playwright, Vitest, Jest, React Testing Library, Supertest" },
        { area: "Frontend", items: "React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS" },
        { area: "Backend", items: "Node.js, NestJS, GraphQL, PostgreSQL" },
        { area: "DevOps", items: "GitLab CI/CD, GitHub Actions, Docker, Git" },
        { area: "Autres", items: "Flutter, Spring Boot, WordPress, Agile" },
    ],
    languages: [],
    qualities: [
        "Esprit d'équipe",
        "Rigueur",
        "Adaptabilité",
        "Communication",
    ],
}

export const cvLabels = {
    sections: {
        profile: "Profil",
        experience: "Expérience professionnelle",
        education: "Formation",
        skills: "Compétences",
        qualities: "Qualités",
    },
    buttons: {
        exportPDF: "Télécharger le CV (PDF)",
    },
    printHint: "Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF ».",
    // Suggested file name when the browser saves the print as PDF.
    pdfTitle: "CV_Soule_Soumare",
}
