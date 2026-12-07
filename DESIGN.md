# DESIGN.md — Portafolio Cristian Camilo Sabogal López

> **Dirección estética:** Editorial Técnica Sobria (*Swiss Modernism 2.0*).  
> **Principio rector:** Precisión tipográfica, retícula matemática, alto contraste WCAG AA y cero ornamentos genéricos.

---

## 1. Paleta Cromática (Rojo Editorial + Negro Obsidiana / Papel Cálido)

Nunca se usa negro puro (`#000000`) ni gris neutro sin teñir; todas las superficies tienen un tinte frío/cálido sutil y el rojo opera como acento quirúrgico de señalización.

### Modo Oscuro (Obsidiana)
| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#0B0B0D` | Fondo base del documento |
| `--color-surface` | `#131316` | Superficies de tarjetas y diálogos |
| `--color-surface-elevated` | `#1A1A1F` | Hover de tarjetas, chips, controles activos |
| `--color-border` | `#24242B` | Líneas divisorias 1px y bordes de retícula |
| `--color-ink` | `#F4F4F5` | Títulos y texto principal (contraste > 16:1) |
| `--color-ink-secondary` | `#B4B4BE` | Párrafos y descripciones (contraste > 8.5:1) |
| `--color-ink-muted` | `#8E8E99` | Metadatos, etiquetas monoespaciadas y footer (contraste > 5.4:1) |
| `--color-accent` | `#F87171` | Acento tipográfico, indicadores y foco visible (contraste > 5.8:1 sobre superficie) |
| `--color-accent-solid` | `#DC2626` | Fondo de CTA primario con texto `#FFFFFF` (contraste > 4.8:1) |
| `--color-accent-hover` | `#B91C1C` | Hover de CTA primario |
| `--color-accent-soft` | `rgba(239, 68, 68, 0.12)` | Fondo suave de badges y avisos de reconocimiento |
| `--color-grid-line` | `rgba(255, 255, 255, 0.035)` | Líneas sutiles de la retícula editorial |

### Modo Claro (Papel Cálido)
| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#F8F7F4` | Fondo papel cálido editorial |
| `--color-surface` | `#FFFFFF` | Tarjetas, diálogo y contenedores |
| `--color-surface-elevated` | `#EFECE6` | Hover de controles y chips |
| `--color-border` | `#E0DDD5` | Líneas divisorias 1px |
| `--color-ink` | `#111113` | Títulos y texto principal |
| `--color-ink-secondary` | `#3F3F46` | Párrafos y descripciones (contraste > 9:1) |
| `--color-ink-muted` | `#52525B` | Metadatos y footer (contraste > 6.8:1) |
| `--color-accent` | `#C81E1E` | Acento tipográfico y foco visible (contraste > 5.6:1) |
| `--color-accent-solid` | `#C81E1E` | CTA primario con texto `#FFFFFF` |
| `--color-accent-hover` | `#991B1B` | Hover de CTA primario |

---

## 2. Tipografía y Jerarquía

- **Títulos (`--font-heading`):** `Space Grotesk` (pesos `500`, `600`, `700`), tracking ajustado (`-0.025em` en `h1`).
- **Cuerpo (`--font-sans`):** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`).
- **Metadatos, índices y métricas (`--font-mono`):** `JetBrains Mono` con `font-variant-numeric: tabular-nums` para cifras alineadas.

---

## 3. Plataforma Web Moderna y Movimiento

- **Theme Toggle API (Barrido Diagonal):** Transición de tema mediante `document.startViewTransition()` con `clip-path: polygon(...)` diagonal (`reveal-dark` / `reveal-light`), respetando `@media (prefers-reduced-motion: no-preference)`.
- **Animaciones de Compositor (`animation-timeline`):** Revelados de scroll mediante `@supports ((animation-timeline: view()) and (animation-range: entry))`, garantizando visibilidad del `100%` sin JavaScript en navegadores sin soporte o con movimiento reducido.
- **Top Layer Nativo (`<dialog>`):** Menú móvil, paleta de comandos (`⌘K` / `Ctrl+K`) y modales de Case Studies usan `<dialog>` con `showModal()` para manejo nativo de `Escape`, `::backdrop`, foco y `inert`.
- **Accesibilidad y Mobile-First:** Todos los elementos interactivos garantizan área táctil mínima de `44×44 px`, *skip link* al contenido principal, `scroll-padding-top` para anclas y contraste WCAG AA (`≥ 4.5:1`).
