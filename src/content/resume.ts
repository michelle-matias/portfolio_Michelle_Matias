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
    title: {
      en: "CTeSP in Information Systems Technologies and Programming",
      pt: "CTeSP em Tecnologias e Programação de Sistemas de Informação",
    },
    institution: {
      en: "Polytechnic Institute of Tomar",
      pt: "Instituto Politécnico de Tomar",
    },
    period: { start: "2025", end: "present" },
    description: {
      en: "Development of skills in programming, databases, information systems and web technologies, with a focus on problem solving and creating efficient and secure solutions.",
      pt: "Desenvolvimento de competências em programação, bases de dados, sistemas de informação e tecnologias web, com foco na resolução de problemas e na criação de soluções eficientes e seguras.",
    },
  },
  {
    id: "television-production",
    title: {
      en: "CTeSP in Television Production and Realization",
      pt: "CTeSP em Produção e Realização Televisiva",
    },
    institution: {
      en: "Polytechnic Institute of Tomar",
      pt: "Instituto Politécnico de Tomar",
    },
    location: { en: "Abrantes Campus", pt: "Polo de Abrantes" },
    period: { start: "2019", end: "2021" },
    description: {
      en: "Planning, producing and distributing content suitable for television entertainment and information formats.",
      pt: "Planeamento, produção e distribuição de conteúdos adequados a formatos televisivos de entretenimento e informação.",
    },
  },
  {
    id: "multimedia-technician",
    title: {
      en: "Professional Course in Multimedia Technician",
      pt: "Curso Profissional de Técnico de Multimédia",
    },
    institution: {
      en: "Fátima Study Center",
      pt: "Centro de Estudos de Fátima",
    },
    location: { en: "Fátima", pt: "Fátima" },
    period: { start: "2016", end: "2019" },
    description: {
      en: "Programming, editing and building web pages for the internet, using HTML editing software.",
      pt: "Programação, edição e construção de páginas para a internet, com software de edição de HTML.",
    },
  },
];

/** Most recent first. */
export const experience: Experience[] = [
  {
    id: "continente",
    kind: "professional",
    organisation: "Continente",
    context: {
      en: "Christmas season support",
      pt: "Reforço da época de Natal",
    },
    role: { en: "Cashier", pt: "Operação de caixa" },
    period: { start: "2025-10", end: "2025-12" },
  },
  {
    id: "copa",
    kind: "professional",
    organisation: "Copa",
    context: {
      en: "Fruit and vegetable store",
      pt: "Loja de frutas e legumes",
    },
    period: { start: "2025-05", end: "2025-08" },
    description: {
      en: "Merchandise restocking and cashier.",
      pt: "Reposição de mercadoria e operação de caixa.",
    },
  },
  {
    id: "mo",
    kind: "professional",
    organisation: "MO",
    context: { en: "Clothing store", pt: "Loja de roupa" },
    period: { start: "2024-12", end: "2025-05" },
    description: {
      en: "Customer service, restocking and product organisation in-store.",
      pt: "Atendimento ao cliente, reposição e organização de produtos em loja.",
    },
  },
  {
    id: "restaurante-chico",
    kind: "professional",
    organisation: "Restaurante Chico",
    role: { en: "Head of dining room", pt: "Chefia de sala" },
    period: { start: "2023-10", end: "2024-08" },
    description: {
      en: "Processing billing and payments for the services provided.",
      pt: "Processamento da faturação e dos pagamentos dos serviços prestados.",
    },
  },
];

/** Not provided by the owner yet. */
export const certifications: Certification[] = [];

/** Not provided by the owner yet. */
export const spokenLanguages: SpokenLanguage[] = [];
