import type {
  Certification,
  Education,
  Experience,
  SpokenLanguage,
} from "@/types/content";

/** Most recent first. */
export const education: Education[] = [
  {
    id: "information-systems-programming",
    title: "CTeSP in Information Systems Technologies and Programming",
    institution: "Polytechnic Institute of Tomar",
    period: { start: "2025", end: "present" },
    description:
      "Development of skills in programming, databases, information systems and web technologies, with a focus on problem solving and creating efficient and secure solutions.",
  },
  {
    id: "television-production",
    title: "CTeSP in Television Production and Realization",
    institution: "Polytechnic Institute of Tomar",
    location: "Abrantes Campus",
    period: { start: "2019", end: "2021" },
    description:
      "Planning, producing and distributing content suitable for television entertainment and information formats.",
  },
  {
    id: "multimedia-technician",
    title: "Professional Course in Multimedia Technician",
    institution: "Fátima Study Center",
    location: "Fátima",
    period: { start: "2016", end: "2019" },
    description:
      "Programming, editing and building web pages for the internet, using HTML editing software.",
  },
];

/** Most recent first. */
export const experience: Experience[] = [
  {
    id: "continente",
    kind: "professional",
    organisation: "Continente",
    context: "Christmas season support",
    role: "Cashier",
    period: { start: "2025-10", end: "2025-12" },
  },
  {
    id: "copa",
    kind: "professional",
    organisation: "Copa",
    context: "Fruit and vegetable store",
    period: { start: "2025-05", end: "2025-08" },
    description: "Merchandise restocking and cashier.",
  },
  {
    id: "mo",
    kind: "professional",
    organisation: "MO",
    context: "Clothing store",
    period: { start: "2024-12", end: "2025-05" },
    description:
      "Customer service, restocking and product organisation in-store.",
  },
  {
    id: "restaurante-chico",
    kind: "professional",
    organisation: "Restaurante Chico",
    role: "Head of dining room",
    period: { start: "2023-10", end: "2024-08" },
    description: "Processing billing and payments for the services provided.",
  },
];

/** Not provided by the owner yet. */
export const certifications: Certification[] = [];

/** Not provided by the owner yet. */
export const spokenLanguages: SpokenLanguage[] = [];
