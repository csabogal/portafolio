import type { LucideIcon } from 'lucide-react'
import { Code2, Server, Database, Wrench, Sparkles } from 'lucide-react'

export interface SkillCategory {
  id: string
  title: string
  icon: LucideIcon
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Code2,
    skills: [
      'React 19',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS 4',
      'HTMX',
      'Alpine.js',
      'TanStack Query',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: Server,
    skills: [
      'Python',
      'Flask',
      'Django / DRF',
      'Node.js',
      'Express',
      'REST APIs',
      'OpenAPI / Swagger',
      'JWT & Idempotencia',
    ],
  },
  {
    id: 'databases',
    title: 'Bases de Datos & ORM',
    icon: Database,
    skills: [
      'PostgreSQL',
      'Supabase (RLS / Edge)',
      'SQLite (WAL)',
      'MySQL',
      'SQLAlchemy',
      'Prisma ORM',
    ],
  },
  {
    id: 'devops-testing',
    title: 'Testing & DevOps',
    icon: Wrench,
    skills: [
      'Pytest',
      'Vitest',
      'Docker & Compose',
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Vite',
      'Vercel',
    ],
  },
  {
    id: 'ai-automation',
    title: 'IA & Automatización',
    icon: Sparkles,
    skills: [
      'Groq (GPT-OSS / LLaMA)',
      'Prompt Engineering',
      'Resend API',
      'ReportLab / fpdf2',
      'openpyxl',
      'Active Directory',
    ],
  },
]
