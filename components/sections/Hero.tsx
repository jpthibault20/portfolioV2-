"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const STACK_ROTATE = [
  "Next.js",
  "TypeScript",
  "React Native",
  "Supabase",
  "C / Embedded",
  "PostgreSQL",
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative container-page min-h-[92vh] flex items-center py-24"
    >
      <div className="relative w-full grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponible pour de nouveaux projets
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            Salut, moi c&apos;est{" "}
            <span className="gradient-text animate-gradient-shift">Thibault</span>.
            <br />
            <span className="text-[var(--muted-foreground)] font-medium">
              Du firmware C aux SaaS Next.js.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed"
          >
            Développeur système embarqué chez steps et fondateur de{" "}
            <span className="text-[var(--foreground)] font-medium">
              JP-developpement
            </span>
            . J&apos;imagine, je code et je livre des produits — web, mobile et
            embarqué — pensés pour durer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="gradient" size="lg">
              <Link href="#contact">
                Discutons d&apos;un projet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">Voir mes projets</Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href={siteConfig.cv} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                CV
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted-foreground)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {siteConfig.location}
            </span>
            <Link
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors"
            >
              <FaGithub className="h-4 w-4" />
              jpthibault20
            </Link>
            <Link
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors"
            >
              <FaLinkedinIn className="h-4 w-4" />
              LinkedIn
            </Link>
          </motion.div>
        </div>

        {/* Visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-square">
            {/* Rotating gradient ring */}
            {!reduce && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-[32px] bg-[conic-gradient(from_0deg,var(--primary),var(--accent),var(--primary))] opacity-60 blur-2xl"
              />
            )}
            <div className="absolute inset-2 rounded-[28px] border border-[var(--border)] bg-[var(--card)]/70 backdrop-blur-xl shadow-2xl shadow-black/30 overflow-hidden">
              <div className="absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--foreground)_10%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />
              <div className="relative h-full flex flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] font-mono">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" />
                    ~/thibault.jeanpierre
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                </div>

                <div className="font-mono text-[13px] space-y-2">
                  <p>
                    <span className="text-[var(--muted-foreground)]"># role</span>
                  </p>
                  <p>
                    <span className="text-[var(--accent)]">embedded</span>
                    {" + "}
                    <span className="text-[var(--primary)]">full-stack</span>
                  </p>
                  <p>
                    <span className="text-[var(--muted-foreground)]"># focus</span>
                  </p>
                  <p className="text-[var(--foreground)]">
                    produits robustes, UX soignée, livrables.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {STACK_ROTATE.map((label) => (
                    <span
                      key={label}
                      className="rounded-md border border-[var(--border)] bg-[var(--muted)]/40 px-2 py-1 text-[11px] font-mono text-[var(--muted-foreground)]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              initial={{ y: 0 }}
              animate={reduce ? {} : { y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 rounded-xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur px-3 py-2 text-xs shadow-xl"
            >
              <span className="font-mono text-[var(--accent)]">const</span>{" "}
              <span className="font-mono">years = 4</span>
            </motion.div>
            <motion.div
              initial={{ y: 0 }}
              animate={reduce ? {} : { y: [6, -6, 6] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 rounded-xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur px-3 py-2 text-xs shadow-xl"
            >
              <span className="font-mono text-[var(--primary)]">ship()</span>
              <span className="font-mono text-[var(--muted-foreground)]">
                {" → production"}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
