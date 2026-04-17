export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
  domain: "Web" | "SaaS" | "Mobile" | "Embarqué" | "Outil";
  accent: "primary" | "accent";
};

export const projects: Project[] = [
  {
    slug: "aeroconnect",
    name: "AeroConnect",
    tagline: "Plateforme connectée pour l'aviation légère",
    description:
      "Application TypeScript dédiée à l'écosystème aéronautique : gestion des vols, des pilotes et des ressources d'un aéroclub, avec une expérience mobile-first.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    repo: "https://github.com/jpthibault20/aeroconnect",
    domain: "SaaS",
    featured: true,
    accent: "primary",
  },
  {
    slug: "pulsepeak2",
    name: "PulsePeak",
    tagline: "Suite performance & monitoring (v2)",
    description:
      "Nouvelle itération TypeScript de PulsePeak, pensée pour l'analyse de performances. Interface moderne, data layer typé et architecture modulaire.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/jpthibault20/pulsepeak2",
    domain: "SaaS",
    featured: true,
    accent: "accent",
  },
  {
    slug: "lp-ulmplanner",
    name: "LP ULM Planner",
    tagline: "Planification de vols ULM",
    description:
      "Outil métier pour la planification et le suivi de vols ULM : créneaux, instructeurs, appareils. Interface épurée et flux optimisés pour les clubs.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repo: "https://github.com/jpthibault20/LP_ULMplanner",
    domain: "Web",
    featured: true,
    accent: "primary",
  },
  {
    slug: "vol-evasion-calendar",
    name: "Vol Évasion — Calendrier",
    tagline: "Calendrier métier pour un club aéronautique",
    description:
      "Module calendrier typé TypeScript : vues personnalisées, réservations, synchronisation temps réel pour une association de vol.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repo: "https://github.com/jpthibault20/vol-evasion-calendar",
    domain: "Web",
    featured: true,
    accent: "accent",
  },
  {
    slug: "jp-developpement",
    name: "JP-developpement",
    tagline: "Site vitrine de l'activité freelance",
    description:
      "Site vitrine présentant les services de JP-developpement : SaaS, web et mobile. Design sur-mesure et stack moderne.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/jpthibault20/jp-developpement",
    demo: "https://jp-developpement.com",
    domain: "Web",
    featured: true,
    accent: "primary",
  },
  {
    slug: "portfolio-v2",
    name: "Portfolio v1",
    tagline: "Ancienne version de ce portfolio",
    description:
      "Première itération du portfolio, point de départ du design et des interactions retravaillées dans cette nouvelle version.",
    stack: ["Next.js", "TypeScript"],
    repo: "https://github.com/jpthibault20/Portfolio-v2",
    domain: "Web",
    accent: "accent",
  },
];
