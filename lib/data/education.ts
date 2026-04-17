export type Education = {
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  highlights?: string[];
};

export const educations: Education[] = [
  {
    school: "Université Bridoux",
    degree: "Master",
    field: "Ingénierie électrique et électronique",
    start: "2021",
    end: "2022",
    highlights: ["Année validée", "Automatisme, électronique, programmation"],
  },
  {
    school: "Lycée de la communication",
    degree: "BTS",
    field: "Systèmes numériques",
    start: "2018",
    end: "2020",
    highlights: ["SysML", "HTML", "Développement embarqué"],
  },
];
