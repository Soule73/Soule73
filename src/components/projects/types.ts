import { StaticImageData } from 'next/image'
import type { ReactElement } from 'react'

export interface ProjectCredentials {
    email: string
    password: string
}

export interface ProjectDetails {
    role?: string
    team?: string
    methodology?: string
    period?: string
    type?: string
    achievements?: string[]
    features?: string[]
    responsibilities?: string[]
}

export interface ProjectUrl {
    name: string
    url: string
    icon: ReactElement
    type: 'primary' | 'secondary' | 'store'
    className?: string
}

export interface Project {
    id: number
    title: string
    /** Short name, used in the projects index. */
    name: string
    /** Kind of product, shown under the name in the index. */
    kind: string
    /** Main technologies, shown as tags in the index. */
    stack: string[]
    description: string
    image: StaticImageData,
    technologies: string[]
    category: string
    urls: ProjectUrl[]
    featured: boolean
    color: string
    status: string
    credentials?: ProjectCredentials
    details?: ProjectDetails

    // Deprecated - kept for backward compatibility
    demoUrl?: string
    playStoreUrl?: string
    playStoreDriverUrl?: string
    githubUrl?: string
}

