import type { Text } from "@/lib/i18n";

/** Text of the About page. The story and the quote are the owner's own. */
export const aboutPageText = {
  label: { en: "About me", pt: "Sobre mim" },
  /** Followed by `titleEmphasis`, in the accent style. */
  title: { en: "From television to", pt: "Da televisão a" },
  titleEmphasis: { en: "a new challenge.", pt: "um novo desafio." },
  story: [
    {
      en: "I started with multimedia, and then studied television production, where I learned to plan and produce content for the screen.",
      pt: "Comecei pela multimédia e depois estudei produção televisiva, onde aprendi a planear e a produzir conteúdos para o ecrã.",
    },
    {
      en: "I had learned what I had to, and I wanted a new challenge. I found software super interesting, so in 2025 I went back to the Polytechnic Institute of Tomar to study it.",
      pt: "Já tinha aprendido o que tinha a aprender e queria um novo desafio. Achei o desenvolvimento de software superinteressante, por isso, em 2025, voltei a estudar no Instituto Politécnico de Tomar.",
    },
    {
      en: "Working in restaurants and shops taught me to communicate clearly, manage my time and solve problems. I bring that to every team I join.",
      pt: "O trabalho em restaurantes e lojas ensinou-me a comunicar com clareza, a gerir o tempo e a resolver problemas. Levo essa experiência para cada equipa em que entro.",
    },
  ],
  quote: {
    en: "I wanted a new challenge, and I found it super interesting.",
    pt: "Queria um novo desafio e achei a área superinteressante.",
  },
  highlightsLabel: { en: "At a glance", pt: "Em resumo" },
  studyTitle: { en: "Studying now", pt: "O que estudo agora" },
  focusTitle: { en: "Focus", pt: "Foco" },
  /** The areas named in the description of the current course. */
  focus: {
    en: "Programming, databases and the web",
    pt: "Programação, bases de dados e web",
  },
};

type AboutItem = { title: Text; description: Text };

/** Based on the professional summary in the owner's résumé. */
const values: AboutItem[] = [
  {
    title: { en: "Teamwork", pt: "Trabalho em equipa" },
    description: {
      en: "I value working with others, with clear communication and accountability.",
      pt: "Valorizo o trabalho com outras pessoas, com comunicação clara e sentido de compromisso.",
    },
  },
  {
    title: { en: "Always learning", pt: "Aprender sempre" },
    description: {
      en: "I am motivated to keep learning, and I pick up new technologies quickly.",
      pt: "Tenho motivação para continuar a aprender e adapto-me depressa a novas tecnologias.",
    },
  },
  {
    title: { en: "People first", pt: "As pessoas primeiro" },
    description: {
      en: "Years of serving customers taught me to focus on what people need.",
      pt: "Os anos de contacto com clientes ensinaram-me a focar-me no que as pessoas precisam.",
    },
  },
];

/** Not provided by the owner yet. The page hides this section until then. */
const interests: AboutItem[] = [];

/** Not provided by the owner yet. The page hides this section until then. */
const ambitions: Text[] = [];

export const aboutStoryText = {
  education: { en: "Academic journey", pt: "Percurso académico" },
  professional: { en: "Professional background", pt: "Percurso profissional" },
  valuesTitle: { en: "What I value", pt: "O que valorizo" },
  values,
  interestsTitle: { en: "Outside of work", pt: "Fora do trabalho" },
  interests,
  ambitionsTitle: { en: "Where I'm heading", pt: "Para onde vou" },
  ambitions,
  closingTitle: {
    en: "Would you like to know more?",
    pt: "Quer saber mais?",
  },
  contactLink: { en: "Get in touch", pt: "Entrar em contacto" },
  resumeLink: { en: "View Résumé", pt: "Ver currículo" },
};
