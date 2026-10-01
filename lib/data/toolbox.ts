export type ToolboxProject = {
  slug: string;
  name: string;
  description: string;
  url: string;
  accent: "primary" | "accent";
};

// TODO: remplacer les URLs par les adresses réelles de chaque projet.
export const toolboxProjects: ToolboxProject[] = [
  {
    slug: "aeroconnect",
    name: "AeroConnect",
    description: "Gestion des vols, pilotes et ressources de l'aéroclub.",
    url: "https://app.aeroconnect.fr/",
    accent: "primary",
  },
  {
    slug: "pulsepeak",
    name: "PulsePeak",
    description: "Suite d'analyse de performances et de monitoring.",
    url: "https://app.pulsepeak.fr/",
    accent: "accent",
  },
  {
    slug: "stockelec",
    name: "StockElec",
    description: "Gestion de stock de composants électroniques.",
    url: "https://stockelec.example.com",
    accent: "primary",
  },
];
