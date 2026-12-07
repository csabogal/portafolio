import { Award, Briefcase, GraduationCap, Languages } from 'lucide-react'
import { Badge, Card, SectionHeader } from '@/components/ui'
import { profile } from '@/data/profile'

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--color-border)]">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="Sobre mí"
          title="Trayectoria, impacto y formación"
          description="Ingeniero de Software graduado en Bogotá con foco en arquitectura práctica, automatización y productos en producción."
        />

        {/* Bento Grid Editorial */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 reveal-on-scroll">
          {/* Bloque Narrativa Principal */}
          <Card hover={false} className="md:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[var(--color-ink)] mb-4">
                De la infraestructura al desarrollo Full Stack
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed">
                <p>
                  Cuento con más de 10 años en tecnología y más de 4 años desarrollando aplicaciones
                  web y automatizaciones para operación real. En{' '}
                  <strong className="text-[var(--color-ink)] font-semibold">Seguros Alfa</strong>{' '}
                  diseñé y puse en producción{' '}
                  <strong className="text-[var(--color-ink)] font-semibold">HAGA+</strong>,
                  galardonada con el reconocimiento presidencial{' '}
                  <span className="text-[var(--color-accent)] font-medium">
                    «Somos Innovadores» (2026)
                  </span>{' '}
                  al reducir errores manuales en un 95% y tiempos operativos en 40%.
                </p>
                <p>
                  Previamente en{' '}
                  <strong className="text-[var(--color-ink)] font-semibold">
                    Cooperativa Juriscoop
                  </strong>{' '}
                  (2018–2022) construí dashboards internos en React, migré aplicaciones heredadas a
                  MySQL y automaticé respaldos críticos con Python.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--color-border)]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
                <Award size={14} className="text-[var(--color-accent)]" aria-hidden="true" />
                <span>Certificaciones</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.certifications.map((cert) => (
                  <Badge key={cert}>{cert}</Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Bloque de Métricas Clave (2x2) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            {profile.bentoMetrics.map((metric) => (
              <Card key={metric.label} className="flex flex-col justify-between p-5">
                <span className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[var(--color-accent)]">
                  {metric.value}
                </span>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{metric.label}</p>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-1 leading-snug">
                    {metric.detail}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Experiencia Laboral */}
          <Card hover={false} className="md:col-span-7">
            <div className="flex items-center gap-2.5 mb-5">
              <Briefcase size={18} className="text-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                Experiencia Profesional
              </h3>
            </div>
            <div className="space-y-5 divide-y divide-[var(--color-border)]">
              {profile.experience.map((exp, idx) => (
                <div key={exp.company} className={idx > 0 ? 'pt-5' : ''}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-[var(--color-ink)]">{exp.company}</h4>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                      {exp.location}
                    </span>
                  </div>
                  <ul className="space-y-1 mb-2.5">
                    {exp.roles.map((role) => (
                      <li
                        key={role.title}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm"
                      >
                        <span className="text-[var(--color-ink-secondary)] font-medium">
                          {role.title}
                        </span>
                        <span className="tabular-nums-mono text-xs text-[var(--color-ink-muted)]">
                          {role.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Educación e Idiomas */}
          <Card hover={false} className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <GraduationCap
                  size={18}
                  className="text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[var(--color-ink)]">Formación</h3>
              </div>
              <div className="space-y-4">
                {profile.education.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[var(--color-accent)] pl-3.5">
                    <p className="text-sm font-semibold text-[var(--color-ink)]">{edu.degree}</p>
                    <p className="text-xs text-[var(--color-ink-secondary)]">{edu.institution}</p>
                    <p className="tabular-nums-mono text-xs text-[var(--color-ink-muted)] mt-0.5">
                      {edu.period}
                    </p>
                    {edu.extra && (
                      <p className="text-xs text-[var(--color-ink-secondary)] mt-1">{edu.extra}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--color-border)]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
                <Languages size={14} className="text-[var(--color-accent)]" aria-hidden="true" />
                <span>Idiomas</span>
              </div>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                {profile.languages.map((lang) => (
                  <li key={lang.name} className="flex items-baseline gap-1.5">
                    <span className="font-semibold text-[var(--color-ink)]">{lang.name}:</span>
                    <span className="text-[var(--color-ink-muted)]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
