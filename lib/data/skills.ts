import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiPython,
  SiSupabase,
  SiPostgresql,
  SiC,
  SiArduino,
  SiAutodesk,
  SiGit,
  SiGithub,
  SiVercel,
  SiLinux,
  SiFramer,
} from "react-icons/si";
import { FaReact, FaMicrochip } from "react-icons/fa6";
import { TbBrandReactNative } from "react-icons/tb";

export type SkillGroup = {
  id: string;
  label: string;
  description: string;
  skills: { name: string; icon: IconType; level?: "confirmé" | "solide" | "familier" }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces modernes, animées et accessibles.",
    skills: [
      { name: "React", icon: SiReact, level: "confirmé" },
      { name: "Next.js", icon: SiNextdotjs, level: "confirmé" },
      { name: "TypeScript", icon: SiTypescript, level: "confirmé" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "confirmé" },
      { name: "JavaScript", icon: SiJavascript, level: "confirmé" },
      { name: "Framer Motion", icon: SiFramer, level: "solide" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    description: "APIs, bases et cloud pour des produits scalables.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: "confirmé" },
      { name: "Python", icon: SiPython, level: "solide" },
      { name: "Supabase", icon: SiSupabase, level: "confirmé" },
      { name: "PostgreSQL", icon: SiPostgresql, level: "solide" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Apps cross-platform iOS & Android.",
    skills: [
      { name: "React Native", icon: TbBrandReactNative, level: "solide" },
      { name: "Expo", icon: FaReact, level: "solide" },
    ],
  },
  {
    id: "embedded",
    label: "Systèmes embarqués",
    description: "Firmware, électronique et prototypage hardware.",
    skills: [
      { name: "C", icon: SiC, level: "confirmé" },
      { name: "Arduino", icon: SiArduino, level: "confirmé" },
      { name: "Électronique", icon: FaMicrochip, level: "solide" },
      { name: "Fusion 360", icon: SiAutodesk, level: "solide" },
    ],
  },
  {
    id: "tools",
    label: "Outils & Ops",
    description: "Workflow de dev et déploiement continus.",
    skills: [
      { name: "Git", icon: SiGit, level: "confirmé" },
      { name: "GitHub", icon: SiGithub, level: "confirmé" },
      { name: "Vercel", icon: SiVercel, level: "confirmé" },
      { name: "Linux", icon: SiLinux, level: "solide" },
    ],
  },
];
