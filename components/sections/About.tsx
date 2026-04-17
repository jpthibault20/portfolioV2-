import { Code2, Cpu, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";

const PILLARS = [
  {
    icon: Cpu,
    title: "Double culture hardware / software",
    description:
      "Formé à l'électronique et aux systèmes numériques, je passe naturellement du firmware C au développement d'un SaaS — en gardant une même exigence : des produits fiables et maintenables.",
  },
  {
    icon: Code2,
    title: "De l'analyse à la production",
    description:
      "J'accompagne les projets sur l'ensemble du cycle : cadrage, choix techniques, développement, mise en prod, infra et optimisation des performances.",
  },
  {
    icon: Rocket,
    title: "Pragmatique, centré produit",
    description:
      "J'écris le code juste nécessaire pour livrer vite, bien, et sans dette inutile. Mes choix techniques servent toujours l'usage, pas l'inverse.",
  },
];

export function About() {
  return (
    <section id="about" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="À propos"
        title="Un profil hybride, au service de produits solides."
        description="Développeur système embarqué chez steps (groupe Kuhn) le jour, fondateur de JP-developpement en dehors, je conçois et livre des produits web, mobile et embarqué pour des entreprises et des startups."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {PILLARS.map((pillar, i) => (
          <ScrollReveal key={pillar.title} delay={i * 0.08}>
            <Card className="h-full p-6 transition-colors hover:border-[var(--primary)]/40">
              <CardContent className="p-0 flex flex-col gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 text-[var(--primary)] ring-1 ring-[var(--primary)]/30">
                  <pillar.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
