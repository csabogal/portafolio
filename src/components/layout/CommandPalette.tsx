import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Copy, Download, FolderGit2, Moon, Search, Sun, X } from 'lucide-react'
import { profile } from '@/data/profile'
import { projectFilterTags, projects, type Project, type ProjectFilterTag } from '@/data/projects'
import { type ResolvedTheme } from '@/hooks/useTheme'

interface CommandItem {
  id: string
  group: 'Acciones' | 'Proyectos' | 'Navegación' | 'Filtros'
  label: string
  hint: string
  action: () => void
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  resolvedTheme: ResolvedTheme
  onToggleTheme: () => void
  onSelectProject: (project: Project) => void
  onSelectFilter: (tag: ProjectFilterTag) => void
}

export function CommandPalette({
  isOpen,
  onClose,
  resolvedTheme,
  onToggleTheme,
  onSelectProject,
  onSelectFilter,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedNotice, setCopiedNotice] = useState(false)

  const handleClose = useCallback(() => {
    setQuery('')
    setActiveIndex(0)
    onClose()
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      handleClose()
      const el = document.querySelector(hash)
      el?.scrollIntoView({ behavior: 'smooth' })
    }

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(profile.email)
        setCopiedNotice(true)
        setTimeout(() => {
          setCopiedNotice(false)
          handleClose()
        }, 700)
      } catch {
        handleClose()
      }
    }

    const downloadCv = () => {
      const link = document.createElement('a')
      link.href = profile.cvPublicUrl
      link.download = profile.cvDownloadName
      document.body.appendChild(link)
      link.click()
      link.remove()
      handleClose()
    }

    const navCommands: CommandItem[] = [
      { id: 'nav-hero', group: 'Navegación', label: 'Ir a Inicio', hint: '#hero', action: () => jumpTo('#hero') },
      { id: 'nav-about', group: 'Navegación', label: 'Ir a Sobre mí', hint: '#about', action: () => jumpTo('#about') },
      { id: 'nav-projects', group: 'Navegación', label: 'Ir a Proyectos', hint: '#projects', action: () => jumpTo('#projects') },
      { id: 'nav-skills', group: 'Navegación', label: 'Ir a Habilidades', hint: '#skills', action: () => jumpTo('#skills') },
      { id: 'nav-contact', group: 'Navegación', label: 'Ir a Contacto', hint: '#contact', action: () => jumpTo('#contact') },
    ]

    const projectCommands: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Proyectos',
      label: `${project.index} · ${project.title}`,
      hint: project.category,
      action: () => {
        handleClose()
        onSelectProject(project)
      },
    }))

    const filterCommands: CommandItem[] = projectFilterTags.map((tag) => ({
      id: `filter-${tag}`,
      group: 'Filtros',
      label: `Filtrar proyectos: ${tag}`,
      hint: 'Stack',
      action: () => {
        onSelectFilter(tag)
        jumpTo('#projects')
      },
    }))

    const actionCommands: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'Acciones',
        label: resolvedTheme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
        hint: 'View Transition',
        action: () => {
          onToggleTheme()
          handleClose()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Acciones',
        label: copiedNotice ? '¡Correo copiado!' : `Copiar correo (${profile.email})`,
        hint: 'Portapapeles',
        action: () => {
          void copyEmail()
        },
      },
      {
        id: 'action-download-cv',
        group: 'Acciones',
        label: 'Descargar Hoja de Vida (PDF)',
        hint: 'PDF 2 págs',
        action: downloadCv,
      },
    ]

    return [...actionCommands, ...projectCommands, ...filterCommands, ...navCommands]
  }, [copiedNotice, handleClose, onSelectFilter, onSelectProject, onToggleTheme, resolvedTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    )
  }, [items, query])

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1)
  const activeOptionId = filtered[safeIndex]?.id

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      )
    } else if (event.key === 'Enter' && filtered[safeIndex]) {
      event.preventDefault()
      filtered[safeIndex]?.action()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Paleta de comandos"
      className="editorial-dialog w-full max-w-xl"
      onClose={handleClose}
      onCancel={(e) => {
        e.preventDefault()
        handleClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose()
      }}
    >
      <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
        <Search size={18} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
        <input
          id="command-palette-search"
          name="command-palette-search"
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="command-palette-listbox"
          aria-activedescendant={activeOptionId}
          aria-autocomplete="list"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Buscar proyecto, sección o acción (ej. Strimo, Python, tema)..."
          aria-label="Buscar en la paleta de comandos"
          className="w-full bg-transparent text-sm sm:text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none min-h-[44px]"
        />
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar paleta de comandos"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        id="command-palette-listbox"
        className="max-h-[55svh] overflow-y-auto p-2"
        role="listbox"
        aria-label="Comandos disponibles"
      >
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-[var(--color-ink-muted)]">
            No se encontraron coincidencias para "{query}".
          </p>
        ) : (
          filtered.map((item, idx) => {
            const isActive = idx === safeIndex
            return (
              <button
                key={item.id}
                id={item.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.action}
                className={[
                  'w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] rounded-lg text-left transition-colors cursor-pointer',
                  isActive
                    ? 'bg-[var(--color-surface-elevated)] text-[var(--color-ink)]'
                    : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-elevated)]',
                ].join(' ')}
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  {item.group === 'Proyectos' && (
                    <FolderGit2 size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                  )}
                  {item.id === 'action-theme' &&
                    (resolvedTheme === 'dark' ? (
                      <Sun size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    ) : (
                      <Moon size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    ))}
                  {item.id === 'action-copy-email' && (
                    <Copy size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                  )}
                  {item.id === 'action-download-cv' && (
                    <Download size={16} className="text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                  )}
                  {(item.group === 'Navegación' || item.group === 'Filtros') && (
                    <ArrowRight size={15} className="text-[var(--color-ink-muted)] shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-xs text-[var(--color-ink-muted)] shrink-0">
                  {item.hint}
                </span>
              </button>
            )
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--color-border)] px-4 py-2.5 text-xs text-[var(--color-ink-muted)] font-mono">
        <span>↑↓ navegar · Enter ejecutar</span>
        <span>Esc cerrar</span>
      </div>
    </dialog>
  )
}
