import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillCategories } from '@/data/skills'

const publicDir = path.resolve(__dirname, '../../../public')

describe('Integridad y privacidad del contenido público', () => {
  it('incluye los 4 proyectos reales con sus capturas WebP existentes', () => {
    expect(projects).toHaveLength(4)

    for (const project of projects) {
      expect(project.gallery.length).toBeGreaterThanOrEqual(2)
      for (const shot of project.gallery) {
        const assetPath = path.join(publicDir, shot.src.replace(/^\//, ''))
        expect(fs.existsSync(assetPath), `Falta captura ${shot.src}`).toBe(true)
        expect(shot.width).toBeGreaterThan(0)
        expect(shot.height).toBeGreaterThan(0)
      }
    }
  })

  it('no expone número de celular ni referencias externas no autorizadas', () => {
    const llmsTxt = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf-8')
    const serialized = JSON.stringify({ profile, projects, skillCategories }) + llmsTxt

    expect(serialized).not.toMatch(/319\s*528/)
    expect(serialized).not.toMatch(/3195283936/)
    expect(serialized.toLowerCase()).not.toContain('armatuvaca')
    expect(serialized.toLowerCase()).not.toContain('smax')
  })

  it('tiene el PDF público del CV disponible para descarga', () => {
    const cvPath = path.join(publicDir, profile.cvPublicUrl.replace(/^\//, ''))
    expect(fs.existsSync(cvPath)).toBe(true)
  })
})
