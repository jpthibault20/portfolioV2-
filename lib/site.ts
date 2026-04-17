export const siteConfig = {
  name: "Thibault Jeanpierre",
  shortName: "Thibault Jeanpierre",
  title: "Thibault Jeanpierre — Développeur système embarqué & Full-Stack",
  description:
    "Portfolio de Thibault Jeanpierre : développeur système embarqué chez steps et fondateur de JP-developpement. Du firmware C aux SaaS Next.js, je conçois et livre des produits robustes.",
  url: "https://jp-developpement.com",
  locale: "fr-FR",
  keywords: [
    "Thibault Jeanpierre",
    "JP-developpement",
    "développeur freelance",
    "système embarqué",
    "Next.js",
    "React",
    "React Native",
    "Supabase",
    "Strasbourg",
    "Metz",
    "portfolio développeur",
  ],
  email: "contact@jp-developpement.com",
  location: "Strasbourg / Metz, France",
  socials: {
    github: "https://github.com/jpthibault20",
    linkedin: "https://www.linkedin.com/in/thibault-jeanpierre-b94a7b198/",
    website: "https://jp-developpement.com",
  },
  cv: "/cv-thibault-jeanpierre.pdf",
} as const;

export type SiteConfig = typeof siteConfig;
