import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Github, Trophy, X } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { type Project } from '@/data/projects'

interface ProjectCaseStudyDialogProps {
  project: Project | null
  onClose: () => void
}

export function ProjectCaseStudyDialog({ project, onClose }: ProjectCaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  if (!project) {
    return <dialog ref={dialogRef} className="editorial-dialog" aria-hidden="true" />
  }

  const gallery = project.gallery
  const currentSlide = gallery[slideIndex] ?? gallery[0]

  const goPrev = () => {
    setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }

  const goNext = () => {
    setSlideIndex((prev) => (prev + 1) % gallery.length)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      className="editorial-dialog w-full"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="tabular-nums-mono text-xs font-semibold text-[var(--color-accent)]">
            {project.index}
          </span>
          <h3 id="case-study-title" className="text-lg sm:text-xl font-bold truncate">
            {project.title}
          </h3>
          {project.version && <Badge variant="accent">{project.version}</Badge>}
        </div>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Cerrar caso de estudio"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer shrink-0"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
        {/* Galería interactiva */}
        {currentSlide && (
          <div className="space-y-3">
            <div className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
              <div className="flex items-center justify-center max-h-[420px] min-h-[220px] p-2">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  className="max-h-[400px] w-auto h-auto object-contain rounded-lg"
                />
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Captura anterior"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)] text-center px-2">
                    <span className="tabular-nums-mono text-[var(--color-accent)] font-semibold mr-2">
                      {slideIndex + 1}/{gallery.length}
                    </span>
                    {currentSlide.caption}
                  </p>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Siguiente captura"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {gallery.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Ver captura ${idx + 1}: ${item.caption}`}
                    aria-current={idx === slideIndex ? 'true' : undefined}
                    className={[
                      'shrink-0 h-14 w-24 rounded-md overflow-hidden border transition-colors cursor-pointer bg-[var(--color-bg)]',
                      idx === slideIndex
                        ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                        : 'border-[var(--color-border)] opacity-70 hover:opacity-100',
                    ].join(' ')}
                  >
                    <img
                      src={item.src}
                      alt=""
                      width={item.width}
                      height={item.height}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {project.recognition && (
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[var(--color-accent-soft)] border border-[var(--color-accent)]/30 text-sm font-medium text-[var(--color-ink)]">
            <Trophy size={18} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <span>{project.recognition}</span>
          </div>
        )}

        {/* Problema y Solución */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] mb-2">
              Problema real
            </h4>
            <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] mb-2">
              Solución implementada
            </h4>
            <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Decisiones arquitectónicas */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
            Arquitectura y decisiones técnicas
          </h4>
          <ul className="space-y-2">
            {project.architectureDecisions.map((decision) => (
              <li
                key={decision}
                className="flex items-start gap-2.5 text-sm text-[var(--color-ink-secondary)]"
              >
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0"
                  aria-hidden="true"
                />
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Funcionalidades */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
            Capacidades clave
          </h4>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[var(--color-ink-secondary)] py-1 border-b border-[var(--color-border)]/60"
              >
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-ink-muted)] shrink-0"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack y Enlaces */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--color-border)]">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button href={project.liveUrl} external size="sm">
                <ExternalLink size={16} aria-hidden="true" />
                <span>Ver sitio en vivo</span>
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} external variant="secondary" size="sm">
                <Github size={16} aria-hidden="true" />
                <span>Repositorio</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
