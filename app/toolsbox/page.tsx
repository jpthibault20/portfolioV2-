import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toolboxProjects, type ToolboxProject } from "@/lib/data/toolbox";
import { isToolboxAuthenticated } from "@/lib/toolbox-auth";
import { logout } from "./actions";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Toolbox",
  robots: { index: false, follow: false },
};

export default async function ToolboxPage() {
  if (!(await isToolboxAuthenticated())) {
    return (
      <section className="container-page flex min-h-dvh flex-col items-center justify-center gap-6 py-20">
        <Card className="w-full max-w-sm p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Toolbox</h1>
          <p className="mt-1 mb-6 text-sm text-[var(--muted-foreground)]">
            Espace privé — authentification requise.
          </p>
          <LoginForm />
        </Card>
        <QuitButton />
      </section>
    );
  }

  return (
    <section className="container-page py-12 md:py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Toolbox
          </h1>
          <p className="mt-2 text-[var(--muted-foreground)]">
            Accès rapide à mes projets.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <form action={logout}>
            <Button type="submit" variant="ghost" size="sm">
              <LogOut />
              Déconnexion
            </Button>
          </form>
          <QuitButton />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {toolboxProjects.map((project) => (
          <ToolCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

function QuitButton() {
  return (
    <Button asChild variant="outline" size="sm">
      <Link href="/">
        <ArrowLeft />
        Quitter
      </Link>
    </Button>
  );
}

function ToolCard({ project }: { project: ToolboxProject }) {
  const accentVar =
    project.accent === "accent" ? "var(--accent)" : "var(--primary)";

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-[var(--primary)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-80"
        style={{
          background: `radial-gradient(400px 200px at 0% 0%, color-mix(in oklch, ${accentVar} 35%, transparent), transparent 60%)`,
        }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{project.name}</h2>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--muted-foreground)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--foreground)]" />
      </div>
      <p className="relative mt-2 text-sm text-[var(--muted-foreground)]">
        {project.description}
      </p>
      <span className="relative mt-4 font-mono text-xs text-[var(--foreground)]/70">
        {new URL(project.url).host}
      </span>
    </a>
  );
}
