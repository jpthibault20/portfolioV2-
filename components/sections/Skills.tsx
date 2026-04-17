"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups } from "@/lib/data/skills";

export function Skills() {
  return (
    <section id="skills" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Compétences"
        title="Ma boîte à outils."
        description="Une stack moderne et éprouvée, du frontend au firmware, choisie pour livrer vite et maintenir sereinement."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.55,
              delay: gi * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 overflow-hidden"
          >
            <div
              aria-hidden
              className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 blur-2xl opacity-40 group-hover:opacity-80 transition-opacity"
            />

            <h3 className="relative text-lg font-semibold tracking-tight">
              {group.label}
            </h3>
            <p className="relative mt-1 text-sm text-[var(--muted-foreground)]">
              {group.description}
            </p>

            <ul className="relative mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.1 + si * 0.03 }}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-1.5 text-xs font-medium text-[var(--foreground)]/90 hover:border-[var(--primary)]/50 hover:text-[var(--foreground)] transition-colors"
                >
                  <skill.icon className="h-3.5 w-3.5 text-[var(--primary)]" />
                  {skill.name}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
