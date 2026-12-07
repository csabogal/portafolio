import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui'
import { profile } from '@/data/profile'

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
} as const

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[min(100svh,860px)] flex items-center pt-28 pb-20 border-b border-[var(--color-border)] editorial-grid-bg"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[var(--color-accent-solid)]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs tracking-wide text-[var(--color-ink-secondary)] uppercase">
                {profile.role}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-[var(--color-ink)] mb-6">
              {profile.shortName}{' '}
              <span className="text-[var(--color-accent)]">{profile.lastName}</span>
            </h1>

            <p className="text-lg sm:text-xl text-[var(--color-ink)] font-medium leading-relaxed max-w-2xl mb-4">
              {profile.heroHeadline}
            </p>

            <p className="text-base text-[var(--color-ink-secondary)] leading-relaxed max-w-2xl mb-8">
              {profile.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="#projects" size="lg">
                <span>Ver Proyectos</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </Button>
              <Button
                href={profile.cvPublicUrl}
                download={profile.cvDownloadName}
                variant="secondary"
                size="lg"
              >
                <Download size={18} aria-hidden="true" />
                <span>Descargar CV (PDF)</span>
              </Button>
              <Button href="#contact" variant="ghost" size="lg">
                Contacto
              </Button>
            </div>
          </div>

          {/* Columna de resumen técnico editorial */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-ink-muted)]">
                  Ficha rápida
                </span>
                <span className="tabular-nums-mono text-xs text-[var(--color-accent)] font-semibold">
                  BOGOTÁ · CO
                </span>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-ink-muted)]">Especialidad</dt>
                  <dd className="font-medium text-[var(--color-ink)] text-right">
                    APIs · Automatización · IA
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-ink-muted)]">Empresa actual</dt>
                  <dd className="font-medium text-[var(--color-ink)] text-right">
                    Seguros Alfa
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-ink-muted)]">Reconocimiento</dt>
                  <dd className="font-medium text-[var(--color-ink)] text-right">
                    Somos Innovadores 2026
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-ink-muted)]">Modalidad</dt>
                  <dd className="font-medium text-[var(--color-ink)] text-right">
                    Remoto / Híbrido
                  </dd>
                </div>
              </dl>

              <div className="flex items-center gap-2 pt-2 border-t border-[var(--color-border)]">
                {profile.socialLinks.map((link) => {
                  const Icon = socialIcons[link.id]
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      aria-label={link.label}
                      className="inline-flex items-center justify-center flex-1 min-h-[44px] rounded-lg border border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
