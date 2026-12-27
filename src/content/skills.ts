import type { Skill } from "@/types/content";

/**
 * The technical skills are the ones taught in the owner's current course, as
 * the owner asked: https://portal2.ipt.pt/pt/cursos/tesps/tesp_tpsi/
 * TypeScript, React Native, Expo, Supabase, PostgreSQL and Playwright come from
 * the owner's projects.
 */
export const skills: Skill[] = [
  { name: "HTML", category: "language" },
  { name: "CSS", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "TypeScript", category: "language" },
  { name: "PHP", category: "language" },
  { name: "Python", category: "language" },
  { name: "C", category: "language" },
  { name: "Java", category: "language" },
  { name: "Kotlin", category: "language" },
  { name: "SQL", category: "language" },
  { name: "PowerShell", category: "language" },
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "Tailwind CSS", category: "framework" },
  { name: "React Native", category: "framework" },
  { name: "Expo", category: "framework" },
  { name: "Bootstrap", category: "framework" },
  { name: ".NET", category: "framework" },
  { name: "Flutter", category: "framework" },
  { name: "MySQL", category: "database" },
  { name: "SQL Server", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Supabase", category: "database" },
  { name: "Git", category: "tool" },
  { name: "GitHub", category: "tool" },
  { name: "Docker", category: "tool" },
  { name: "Visual Studio Code", category: "tool" },
  { name: "Visual Studio", category: "tool" },
  { name: "IntelliJ IDEA", category: "tool" },
  { name: "PyCharm", category: "tool" },
  { name: "Android Studio", category: "tool" },
  { name: "Postman", category: "tool" },
  { name: "Playwright", category: "tool" },
  { name: "Wireshark", category: "tool" },
  { name: "Cisco Packet Tracer", category: "tool" },
  { name: "Windows Server", category: "tool" },
  { name: "Power BI", category: "tool" },
  { name: "Power Apps", category: "tool" },
  { name: "Microsoft Azure", category: "tool" },
  {
    name: {
      en: "Quick to learn new technologies",
      pt: "Rapidez na aprendizagem de novas tecnologias",
    },
    category: "soft",
  },
  {
    name: { en: "Multitasking", pt: "Capacidade multitarefa" },
    category: "soft",
  },
  {
    name: {
      en: "Prioritising tasks and meeting deadlines",
      pt: "Definição de prioridades e cumprimento de prazos",
    },
    category: "soft",
  },
  {
    name: {
      en: "Clear communication and accountability",
      pt: "Comunicação clara e sentido de compromisso",
    },
    category: "soft",
  },
  {
    name: {
      en: "Motivation, creativity and responsibility",
      pt: "Motivação, criatividade e responsabilidade",
    },
    category: "soft",
  },
];
