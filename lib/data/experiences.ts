export type Experience = {
  company: string;
  role: string;
  type: string;
  start: string;
  end: string | "Aujourd'hui";
  location: string;
  mode?: "Sur site" | "Hybride" | "Remote";
  description: string;
  highlights: string[];
  stack: string[];
  link?: string;
};

export const experiences: Experience[] = [
  {
    company: "steps",
    role: "Développeur système embarqué",
    type: "CDI",
    start: "Février 2025",
    end: "Aujourd'hui",
    location: "Strasbourg, Grand Est",
    mode: "Sur site",
    description:
      "Conception et développement de logiciels embarqués pour le groupe Kuhn, acteur majeur du machinisme agricole.",
    highlights: [
      "Développement firmware en C sur cibles embarquées",
      "Participation au cycle produit : analyse, spécification, tests et mise en série",
      "Collaboration transverse avec les équipes électronique et produit",
    ],
    stack: ["C", "Embedded", "Toolchains", "Tests unitaires"],
  },
  {
    company: "JP-developpement",
    role: "CEO & Lead Developer",
    type: "Indépendant",
    start: "Janvier 2024",
    end: "Aujourd'hui",
    location: "Grand Est",
    mode: "Hybride",
    description:
      "Conception et livraison de SaaS et d'applications web / mobile pour entreprises et startups, de l'analyse des besoins à la mise en production.",
    highlights: [
      "Analyse des besoins et proposition de solutions techniques adaptées",
      "Développement de produits fonctionnels, maintenables et évolutifs",
      "Suivi de projets end-to-end : conception → prod → infra → perfs",
    ],
    stack: [
      "Next.js",
      "React",
      "React Native",
      "Node.js",
      "Python",
      "Supabase",
      "PostgreSQL",
    ],
    link: "https://jp-developpement.com",
  },
  {
    company: "EI JEANPIERRE Thibault",
    role: "Consultant indépendant",
    type: "Indépendant",
    start: "Janvier 2024",
    end: "Février 2025",
    location: "Metz, Grand Est",
    mode: "Hybride",
    description:
      "Missions de conseil et de prototypage électronique pour des clients locaux.",
    highlights: [
      "Conception de cartes électroniques autour d'Arduino",
      "Modélisation 3D et prototypage rapide via Autodesk Fusion 360",
      "Accompagnement technique de projets mêlant hardware et software",
    ],
    stack: ["Arduino", "Fusion 360", "Impression 3D", "Électronique"],
  },
  {
    company: "LTG_Tech",
    role: "Développeur électronique",
    type: "Contrat en alternance",
    start: "Septembre 2021",
    end: "Janvier 2024",
    location: "Metz, Grand Est",
    mode: "Sur site",
    description:
      "Développement de solutions électroniques embarquées, du prototype à la mise en production.",
    highlights: [
      "Développement électronique et intégration de systèmes embarqués",
      "Versioning et collaboration via Git / GitHub",
      "Prototypage avec impression 3D et outillage interne",
    ],
    stack: ["C", "Électronique", "Git", "Impression 3D", "SysML"],
  },
];
