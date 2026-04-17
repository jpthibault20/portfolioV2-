import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { educations } from "@/lib/data/education";

export function Education() {
  return (
    <section id="education" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Formation"
        title="Des fondations en électronique et systèmes numériques."
        description="Un cursus orienté hardware / bas-niveau qui continue d'alimenter ma pratique, jusqu'au développement web et mobile moderne."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {educations.map((ed, i) => (
          <ScrollReveal key={`${ed.school}-${ed.degree}`} delay={i * 0.08}>
            <article className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 h-full">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)]/25 to-[var(--accent)]/25 text-[var(--primary)] ring-1 ring-[var(--primary)]/30">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-mono text-[var(--muted-foreground)]">
                    {ed.start} — {ed.end}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">
                    {ed.degree} · {ed.field}
                  </h3>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {ed.school}
                  </p>

                  {ed.highlights && ed.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {ed.highlights.map((h) => (
                        <Badge key={h} variant="outline">
                          {h}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
