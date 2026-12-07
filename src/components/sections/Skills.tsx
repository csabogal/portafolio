import { Badge, Card, SectionHeader } from '@/components/ui'
import { skillCategories } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[var(--color-border)]">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Habilidades"
          title="Stack técnico y herramientas"
          description="Herramientas con las que trabajo a diario en producción, desde el modelo de datos hasta la interfaz."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-on-scroll">
          {skillCategories.map((category) => (
            <Card key={category.id} className="flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-[var(--color-border)] pb-3.5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <category.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[var(--color-ink)]">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
