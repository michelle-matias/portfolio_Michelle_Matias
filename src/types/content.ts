/*
 * Types for the portfolio content in `src/content/`.
 *
 * Optional fields and empty lists mean "not provided by the owner yet".
 * Pages hide what is missing and never fill the gap with invented content.
 */

/** A year (`2025`) or a year and month (`2025-10`). */
export type PartialDate = `${number}` | `${number}-${number}`;

export type Period = {
  start: PartialDate;
  end: PartialDate | "present";
};

export type Profile = {
  name: string;
  /** Professional title, shown next to the name. */
  title: string;
  summary: string;
  links: ProfileLinks;
};

/** Only details the owner has agreed to publish. */
export type ProfileLinks = {
  github?: string;
  linkedin?: string;
  email?: string;
};

export type Education = {
  id: string;
  title: string;
  institution: string;
  location?: string;
  period: Period;
  description: string;
};

export type ExperienceKind = "professional" | "academic" | "volunteer";

export type Experience = {
  id: string;
  kind: ExperienceKind;
  organisation: string;
  /** What the organisation is, when the name alone is unclear. */
  context?: string;
  /** Job title. Omitted when the résumé does not state one. */
  role?: string;
  period: Period;
  description?: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: PartialDate;
  url?: string;
};

export type SpokenLanguage = {
  name: string;
  /** For example "Native", or a CEFR level such as "B2". */
  level: string;
};

export type SkillCategory =
  "language" | "framework" | "database" | "tool" | "soft";

/** Skills have no score or percentage, by design. */
export type Skill = {
  name: string;
  category: SkillCategory;
};

export type ProjectImage = {
  /** Path inside `public/`, starting with a slash. */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  /** Used in the address: `/projects/<slug>`. */
  slug: string;
  title: string;
  category: string;
  date: PartialDate;
  /** One or two sentences for the project card. */
  description: string;
  /** Use the same names as in `skills.ts`, so the Skills page can link here. */
  technologies: string[];
  featured: boolean;
  cover: ProjectImage;
  repositoryUrl?: string;
  demoUrl?: string;
  caseStudy: {
    overview: string;
    objectives: string[];
    functionalities: string[];
    /** What the owner did personally. Essential for group work. */
    contributions: string[];
    implementation?: string;
    challenges: ProjectChallenge[];
    learnings: string[];
    screenshots: ProjectImage[];
  };
};
