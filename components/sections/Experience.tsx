"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";
import { experiences } from "@/lib/data/experiences";
import Link from "next/link";

export function Experience() {
  return (
    <section id="experience" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Parcours"
        title="Quatre ans à construire, des cartes au cloud."
        description="De l'alternance en électronique aux SaaS modernes, un fil rouge : livrer des produits qui fonctionnent, en production, pour de vrais utilisateurs."
      />

      <div className="relative">
        {/* Vertical line */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--border)] to-transparent"
        />

        <ul className="space-y-10">
          {experiences.map((exp, index) => {
            const left = index % 2 === 0;
            return (
              <li
                key={`${exp.company}-${exp.start}`}
                className="relative grid md:grid-cols-2 gap-6 md:gap-10"
              >
                {/* Dot */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-3 w-3 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] ring-4 ring-[var(--background)] shadow-[0_0_18px_color-mix(in_oklch,var(--primary)_60%,transparent)]"
                />

                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={[
                    "relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 md:p-7 ml-10 md:ml-0",
                    left ? "md:col-start-1 md:pr-10" : "md:col-start-2 md:pl-10",
                  ].join(" ")}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)] font-mono">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.start}</span>
                    <span>→</span>
                    <span>{exp.end}</span>
                    <span className="opacity-60">•</span>
                    <span>{exp.type}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {exp.role}
                    <span className="text-[var(--muted-foreground)]"> · </span>
                    {exp.link ? (
                      <Link
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--primary)] hover:underline"
                      >
                        {exp.company}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <span className="text-[var(--primary)]">{exp.company}</span>
                    )}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted-foreground)] inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                    {exp.mode ? ` · ${exp.mode}` : ""}
                  </p>

                  <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2 text-sm text-[var(--foreground)]/90"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </motion.article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
