import { useEffect, useRef, useState } from 'react'
import { Command, Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ui'
import { type ResolvedTheme } from '@/hooks/useTheme'

const navItems = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Contacto', href: '#contact' },
] as const

interface HeaderProps {
  resolvedTheme: ResolvedTheme
  onToggleTheme: () => void
  onOpenPalette: () => void
}

export function Header({ resolvedTheme, onToggleTheme, onOpenPalette }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolledFallback, setIsScrolledFallback] = useState(false)
  const drawerRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')

    if (supportsScrollTimeline) return

    const onScroll = () => setIsScrolledFallback(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const drawer = drawerRef.current
    if (!drawer) return

    if (isMobileMenuOpen && !drawer.open) {
      drawer.showModal()
    } else if (!isMobileMenuOpen && drawer.open) {
      drawer.close()
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md transition-colors duration-200',
          'header-scroll-surface',
          isScrolledFallback
            ? 'bg-[var(--color-bg)]/90 border-[var(--color-border)]'
            : 'bg-transparent border-transparent',
        ].join(' ')}
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 min-h-[44px] px-2 -ml-2 rounded-lg font-heading text-xl font-bold tracking-tight text-[var(--color-ink)]"
          >
            <span>CS</span>
            <span className="inline-block w-2 h-2 rounded-xs bg-[var(--color-accent-solid)]" aria-hidden="true" />
          </a>

          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] px-3.5 text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Abrir paleta de comandos (Ctrl+K)"
              className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-mono text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
            >
              <Command size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Comandos</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-ink)] text-[11px]">
                Ctrl K
              </kbd>
            </button>

            <ThemeToggle resolvedTheme={resolvedTheme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] cursor-pointer"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-label="Menú de navegación móvil"
        className="mobile-drawer-dialog"
        onClose={() => setIsMobileMenuOpen(false)}
        onCancel={(e) => {
          e.preventDefault()
          setIsMobileMenuOpen(false)
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current) setIsMobileMenuOpen(false)
        }}
      >
        <div className="flex flex-col h-full p-5">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4 mb-4">
            <span className="font-heading text-lg font-bold text-[var(--color-ink)]">
              Navegación
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Cerrar menú de navegación"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] cursor-pointer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-[48px] px-4 rounded-lg text-base font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-elevated)] transition-colors"
              >
                <span>{item.label}</span>
                <span className="tabular-nums-mono text-xs text-[var(--color-ink-muted)]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  )
}
