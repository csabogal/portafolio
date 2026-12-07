import { useEffect, useState } from 'react'
import { CommandPalette, Footer, Header } from '@/components/layout'
import {
  About,
  Contact,
  Hero,
  ProjectCaseStudyDialog,
  Projects,
  Skills,
} from '@/components/sections'
import { type Project, type ProjectFilterTag } from '@/data/projects'
import { useTheme } from '@/hooks/useTheme'

export function App() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTag>('Todos')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <Header
        resolvedTheme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setIsPaletteOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={setSelectedProject}
        />
        <Skills />
        <Contact />
      </main>

      <Footer />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        resolvedTheme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
        onSelectFilter={setActiveFilter}
      />

      <ProjectCaseStudyDialog
        key={selectedProject?.id ?? 'none'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
