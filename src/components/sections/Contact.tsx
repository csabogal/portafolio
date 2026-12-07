import { useState } from 'react'
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { Button, Card, SectionHeader } from '@/components/ui'
import { profile } from '@/data/profile'

const contactIcons = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
} as const

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          eyebrow="Contacto"
          title="Contacto directo"
          description="Abierto a oportunidades como Ingeniero de Software / Desarrollador Full Stack (remoto o Bogotá)."
        />

        <Card hover={false} className="p-6 sm:p-8 reveal-on-scroll">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* Canales directos */}
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-xl font-bold text-[var(--color-ink)] mb-4">
                Canales directos
              </h3>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {profile.socialLinks.map((item) => {
                  const Icon = contactIcons[item.id]
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center justify-between gap-4 py-3.5 min-h-[52px] group hover:bg-[var(--color-surface-elevated)] px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={18}
                          className="text-[var(--color-accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)] w-20 shrink-0">
                          {item.label}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[var(--color-ink)] truncate group-hover:text-[var(--color-accent)] transition-colors">
                          {item.value}
                        </span>
                      </span>
                    </a>
                  )
                })}

                <div className="flex items-center gap-3 py-3.5 min-h-[52px] px-2 -mx-2">
                  <MapPin
                    size={18}
                    className="text-[var(--color-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)] w-20 shrink-0">
                    Ubicación
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[var(--color-ink)]">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 md:border-l md:border-[var(--color-border)] md:pl-8 flex flex-col justify-between gap-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] mb-2">
                  Respuesta rápida
                </p>
                <h4 className="text-xl font-bold text-[var(--color-ink)] mb-2">
                  ¿Tienes una vacante o un proyecto en mente?
                </h4>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  Copia mi correo en un clic, escríbeme directo o descarga mi Hoja de Vida en PDF.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="w-full"
                >
                  {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  <span>{copied ? 'Correo copiado al portapapeles' : 'Copiar correo'}</span>
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    href={`mailto:${profile.email}?subject=Oportunidad%20Profesional`}
                    variant="secondary"
                    className="w-full"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Escribir</span>
                  </Button>
                  <Button
                    href={profile.cvPublicUrl}
                    download={profile.cvDownloadName}
                    variant="secondary"
                    className="w-full"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>CV PDF</span>
                  </Button>
                </div>

                <p className="sr-only" aria-live="polite">
                  {copied ? `Correo ${profile.email} copiado al portapapeles` : ''}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
