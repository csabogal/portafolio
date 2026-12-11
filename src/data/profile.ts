export interface SocialLink {
  id: 'github' | 'linkedin' | 'email'
  label: string
  value: string
  href: string
  external: boolean
}

export interface BentoMetric {
  value: string
  label: string
  detail: string
}

export interface ExperienceItem {
  company: string
  location: string
  roles: { title: string; period: string }[]
  summary: string
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  extra?: string
}

export const profile = {
  brand: 'CS',
  fullName: 'Cristian Camilo Sabogal López',
  shortName: 'Cristian Camilo',
  lastName: 'Sabogal López',
  role: 'Ingeniero de Software | Full Stack Developer',
  location: 'Bogotá, Colombia',
  timezone: 'UTC-5 · America/Bogota',
  availability: 'Disponible para roles Front-End, Back-End & Full Stack',
  email: 'camilo.sabogal@hotmail.com',
  cvPublicUrl: '/cv/CV-Cristian-Camilo-Sabogal.pdf',
  cvDownloadName: 'CV-Cristian-Camilo-Sabogal.pdf',
  llmsUrl: '/llms.txt',
  heroHeadline:
    'Construyo aplicaciones web, herramientas internas y automatizaciones con IA que ya corren en producción.',
  heroSubheadline:
    '+10 años de trayectoria en tecnología y +4 años creando aplicaciones Full Stack con React, TypeScript, Python y PostgreSQL.',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/csabogal',
      href: 'https://github.com/csabogal',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/ccsabogal',
      href: 'https://www.linkedin.com/in/ccsabogal/',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      value: 'camilo.sabogal@hotmail.com',
      href: 'mailto:camilo.sabogal@hotmail.com',
      external: false,
    },
  ] satisfies SocialLink[],
  bentoMetrics: [
    {
      value: '+10 años',
      label: 'Trayectoria en TI',
      detail: 'Infraestructura, soporte y desarrollo de software',
    },
    {
      value: '-95%',
      label: 'Errores operativos',
      detail: 'Impacto medido en Seguros Alfa con HAGA+',
    },
    {
      value: '199+',
      label: 'Tests automatizados',
      detail: 'Cobertura real en Pytest y Vitest',
    },
    {
      value: 'B2 · UTC-5',
      label: 'Inglés & Zona horaria',
      detail: 'Comunicación técnica y trabajo remoto',
    },
  ] satisfies BentoMetric[],
  experience: [
    {
      company: 'Seguros Alfa',
      location: 'Bogotá, Colombia',
      roles: [
        { title: 'Analista de Accesos (Contrato Directo)', period: 'May. 2025 – Actual' },
        { title: 'Administrador de Control de Accesos (Linexperts)', period: 'Nov. 2022 – Abr. 2025' },
      ],
      summary:
        'Diseñé y puse en producción HAGA+ (galardón Somos Innovadores 2026) y Agenda de Compensación, reduciendo errores manuales en 95% y tiempos operativos en 40%.',
    },
    {
      company: 'Cooperativa Juriscoop',
      location: 'Bogotá, Colombia',
      roles: [{ title: 'Analista de Tecnología', period: '2018 – 2022' }],
      summary:
        'Construí dashboards internos con React, migré aplicaciones heredadas hacia MySQL y automaticé respaldos críticos de servidores con Python.',
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      institution: 'Politécnico Grancolombiano',
      degree: 'Ingeniero de Software (Graduado)',
      period: '2020 – Nov. 2026',
      extra: 'Diplomado en Ciencias de la Computación',
    },
    {
      institution: 'Instituto INCADE',
      degree: 'Técnico Laboral en Redes y Computadores',
      period: '2012',
    },
  ] satisfies EducationItem[],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 — Intermedio Alto' },
    { name: 'Portugués', level: 'Básico' },
  ],
  certifications: [
    'Front-End Developer (Platzi)',
    'Git y GitHub Profesional (Platzi)',
    'Inteligencia Artificial (Platzi)',
    'Prompt Engineering (Platzi)',
  ],
} as const
