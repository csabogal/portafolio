import { useCallback, useEffect, useState } from 'react'

export type ThemePreference = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'dark'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readStoredTheme(): ThemePreference {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value === 'light' || value === 'dark') {
      return value
    }
  } catch {
    // localStorage bloqueado por políticas del navegador
  }
  return 'system'
}

function applyThemeToDocument(preference: ThemePreference): void {
  const root = document.documentElement
  const meta = document.querySelector('meta[name="color-scheme"]')

  if (preference === 'system') {
    root.removeAttribute('data-theme')
    meta?.setAttribute('content', 'light dark')
    return
  }

  root.dataset.theme = preference
  meta?.setAttribute('content', preference)
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() => readStoredTheme())
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme())

  const resolvedTheme: ResolvedTheme = preference === 'system' ? systemTheme : preference

  useEffect(() => {
    applyThemeToDocument(preference)
  }, [preference])

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = () => setSystemTheme(mediaQuery.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', onMediaChange)

    const onStorageChange = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPreference(readStoredTheme())
      }
    }
    window.addEventListener('storage', onStorageChange)

    return () => {
      mediaQuery.removeEventListener('change', onMediaChange)
      window.removeEventListener('storage', onStorageChange)
    }
  }, [])

  const setTheme = useCallback(
    (next: ThemePreference) => {
      const commit = () => {
        try {
          if (next === 'system') {
            localStorage.removeItem(STORAGE_KEY)
          } else {
            localStorage.setItem(STORAGE_KEY, next)
          }
        } catch {
          // Ignorar error de almacenamiento manteniendo estado en memoria
        }
        applyThemeToDocument(next)
        setPreference(next)
      }

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
        document.startViewTransition(commit)
      } else {
        commit()
      }
    },
    [],
  )

  const toggleTheme = useCallback(() => {
    const target: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    const currentSystem = getSystemTheme()
    setTheme(target === currentSystem ? 'system' : target)
  }, [resolvedTheme, setTheme])

  return {
    preference,
    resolvedTheme,
    toggleTheme,
    setTheme,
  }
}
