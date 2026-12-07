interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 border-b border-[var(--color-border)] pb-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="tabular-nums-mono text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
          {index}
        </span>
        <span className="h-px w-6 bg-[var(--color-border)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-ink-muted)]">
          {eyebrow}
        </span>
      </div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] max-w-xl">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
