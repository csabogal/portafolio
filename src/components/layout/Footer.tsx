import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
} as const

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-10">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            {profile.socialLinks.map((link) => {
              const Icon = iconMap[link.id]
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-surface-elevated)] transition-colors"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              )
            })}
            <a
              href={profile.llmsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg font-mono text-xs text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-surface-elevated)] transition-colors"
            >
              <FileText size={15} aria-hidden="true" />
              <span>llms.txt</span>
            </a>
          </div>

          <p className="text-sm text-[var(--color-ink-secondary)] text-center">
            &copy; {currentYear} {profile.fullName}.
          </p>

          <p className="font-mono text-xs text-[var(--color-ink-muted)] text-center">
            React 19 · TypeScript · Tailwind CSS 4
          </p>
        </div>
      </div>
    </footer>
  )
}
