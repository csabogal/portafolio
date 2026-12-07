# Portafolio — Cristian Camilo Sabogal López

Portafolio profesional de **Ingeniero de Software & Full Stack Developer**, construido con React 19, TypeScript, Vite 7 y Tailwind CSS 4 bajo una estética editorial técnica sobria (Rojo Editorial + Negro Obsidiana / Papel Cálido).

> [!NOTE]
> El despliegue público en `csabogal.github.io` protege datos sensibles: excluye el número celular tanto en la web como en el PDF descargable y omite enlaces o branding de repositorios corporativos privados.

## Características Principales

- **Identidad y Sistema de Diseño (`DESIGN.md`):** Paleta adaptable Light/Dark con **Theme Toggle API** (barrido diagonal mediante `document.startViewTransition()`).
- **Paleta de Comandos (`⌘K` / `Ctrl+K`):** Navegación rápida por teclado, filtrado de proyectos, cambio de tema, copia de correo y descarga de CV.
- **Casos de Estudio Interactivos (`<dialog>`):** Galería navegable con imágenes WebP optimizadas, problema real, decisiones arquitectónicas y métricas de impacto para **HAGA+ v2.10**, **Strimo v2.2**, **Pasarela de Pagos Full Stack** y **Agenda de Compensación**.
- **Plataforma Web Moderna & Accesibilidad:** CSS Scroll-Driven Animations en compositor, `<dialog>` nativo, `llms.txt`, JSON-LD `Person`, WCAG AA (`100` en Accessibility, Best Practices y SEO en Lighthouse).
- **Testing Automatizado:** Suite en **Vitest + Testing Library** validando integridad de datos, privacidad y flujos de UI.

## Comandos

```bash
npm run dev       # Servidor de desarrollo con HMR
npm run test      # Ejecutar pruebas con Vitest
npm run lint      # Ejecutar ESLint
npm run build     # TypeScript strict check + build de producción
npm run preview   # Previsualizar build de producción
npm run deploy    # Compilar y desplegar en GitHub Pages
```
