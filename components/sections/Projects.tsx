"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Projets"
        title="Une sélection de projets récents."
        description="Des SaaS et outils métier développés pour des clients ou en solo — la plupart en TypeScript, Next.js et Supabase."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="h-4 w-4" />
            Voir tous mes projets
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accentVar =
    project.accent === "accent" ? "var(--accent)" : "var(--primary)";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 flex flex-col"
    >
      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(500px circle at var(--x,50%) var(--y,50%), color-mix(in oklch, ${accentVar} 22%, transparent), transparent 40%)`,
        }}
      />

      {/* Visual header */}
      <div
        className={cn(
          "relative mb-5 h-32 rounded-xl overflow-hidden border border-[var(--border)]",
          "bg-[var(--muted)]/40"
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-80"
          style={{
            background: `radial-gradient(400px 200px at 10% 0%, color-mix(in oklch, ${accentVar} 55%, transparent), transparent 60%), radial-gradient(400px 300px at 110% 120%, color-mix(in oklch, ${accentVar} 35%, transparent), transparent 60%)`,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklch, var(--foreground) 20%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 20%, transparent) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative z-10 h-full flex items-end p-4">
          <span className="font-mono text-xs text-[var(--foreground)]/80">
            <span className="text-[var(--muted-foreground)]">/</span>
            {project.slug}
          </span>
        </div>
        <Badge
          variant={project.accent === "accent" ? "accent" : "default"}
          className="absolute top-3 right-3"
        >
          {project.domain}
        </Badge>
      </div>

      <h3 className="text-lg font-semibold tracking-tight">
        {project.name}
      </h3>
      <p className="mt-1 text-sm text-[var(--muted-foreground)]">
        {project.tagline}
      </p>
      <p className="mt-3 text-sm text-[var(--foreground)]/80 leading-relaxed">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <Badge key={s} variant="outline">
            {s}
          </Badge>
        ))}
      </div>

      <div className="mt-auto pt-5 flex items-center gap-2">
        {project.repo && (
          <Button asChild variant="outline" size="sm">
            <Link
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir le code de ${project.name} sur GitHub`}
            >
              <FaGithub className="h-4 w-4" />
              Code
            </Link>
          </Button>
        )}
        {project.demo && (
          <Button asChild variant="gradient" size="sm">
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir la démo de ${project.name}`}
            >
              Démo
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </motion.article>
  );
}
