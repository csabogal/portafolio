import { useState } from 'react'
import { ArrowUpRight, ExternalLink, Github, Images, Trophy } from 'lucide-react'
import { Badge, Button, Card, SectionHeader } from '@/components/ui'
import {
  projectFilterTags,
  projects,
  type Project,
  type ProjectFilterTag,
} from '@/data/projects'

interface ProjectsProps {
  activeFilter: ProjectFilterTag
  onFilterChange: (tag: ProjectFilterTag) => void
  onSelectProject: (project: Project) => void
}

function ProjectImage({
  project,
  onSelectProject,
}: {
  project: Project
  onSelectProject: (project: Project) => void
}) {
  const [hasError, setHasError] = useState(false)
  const cover = project.gallery[0]

  if (!cover || hasError) {
    return (
      <div className="aspect-video rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] flex items-center justify-center p-6">
        <span className="font-heading text-2xl font-bold text-[var(--color-ink)]">
          {project.title}
        </span>
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={`Abrir galería de ${project.title}`}
        className="block w-full text-left cursor-pointer rounded-lg"
      >
        <div className="aspect-video rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
          <img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </button>
      {project.gallery.length > 1 && (
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-bg)]/90 border border-[var(--color-border)] font-mono text-xs text-[var(--color-ink)]">
          <Images size={13} className="text-[var(--color-accent)]" aria-hidden="true" />
          <span>{project.gallery.length} capturas</span>
        </span>
      )}
    </div>
  )
}

export function Projects({ activeFilter, onFilterChange, onSelectProject }: ProjectsProps) {
  const filteredProjects =
    activeFilter === 'Todos'
      ? projects.filter((p) => p.featured)
      : projects.filter((p) => p.featured && p.filterTags.includes(activeFilter))

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-[var(--color-border)]">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="Proyectos"
          title="Casos de estudio y sistemas reales"
          description="Cuatro sistemas con capturas reales, decisiones técnicas y restricciones de entorno."
        />

        {/* Filtros por stack */}
        <div
          role="group"
          aria-label="Filtrar proyectos por tecnología"
          className="flex flex-wrap gap-2 mb-10"
        >
          {projectFilterTags.map((tag) => {
            const isSelected = activeFilter === tag
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(tag)}
                className={[
                  'min-h-[44px] px-4 rounded-lg font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[var(--color-accent-solid)] text-white border-transparent'
                    : 'bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]',
                ].join(' ')}
              >
                {tag}
              </button>
            )
          })}
        </div>

        {/* Lista editorial de proyectos */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => (
            <Card key={project.id} hover={false} className="p-6 sm:p-8 reveal-on-scroll">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div
                  className={[
                    'lg:col-span-6 group',
                    idx % 2 === 1 ? 'lg:order-2' : '',
                  ].join(' ')}
                >
                  <ProjectImage project={project} onSelectProject={onSelectProject} />
                </div>

                <div
                  className={[
                    'lg:col-span-6 flex flex-col justify-between gap-5',
                    idx % 2 === 1 ? 'lg:order-1' : '',
                  ].join(' ')}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="tabular-nums-mono text-xs font-semibold text-[var(--color-accent)]">
                        {project.index}
                      </span>
                      <Badge variant="accent">{project.category}</Badge>
                      {project.version && <Badge>{project.version}</Badge>}
                      <span className="tabular-nums-mono text-xs text-[var(--color-ink-muted)] ml-auto">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[var(--color-ink-muted)] mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {project.recognition && (
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-accent-soft)] border border-[var(--color-accent)]/30 text-xs sm:text-sm font-medium text-[var(--color-ink)]">
                      <Trophy size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>{project.recognition}</span>
                    </div>
                  )}

                  {/* Métricas rápidas */}
                  <dl className="grid grid-cols-3 gap-3 border-y border-[var(--color-border)] py-3">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)]">
                          {m.label}
                        </dt>
                        <dd className="tabular-nums-mono text-sm sm:text-base font-bold text-[var(--color-ink)] mt-0.5">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Acciones */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button onClick={() => onSelectProject(project)} size="sm">
                      <span>Ver caso de estudio</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                    {project.liveUrl && (
                      <Button href={project.liveUrl} external variant="secondary" size="sm">
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Sitio en vivo</span>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button href={project.githubUrl} external variant="ghost" size="sm">
                        <Github size={15} aria-hidden="true" />
                        <span>Código</span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
