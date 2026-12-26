/*
 * Types for the portfolio content in `src/content/`.
 *
 * Optional fields and empty lists mean "not provided by the owner yet".
 * Pages hide what is missing and never fill the gap with invented content.
 *
 * `Text` is written in every language. Names that never change are strings.
 */

import type { Text } from "@/lib/i18n";

/** A year (`2025`) or a year and month (`2025-10`). */
export type PartialDate = `${number}` | `${number}-${number}`;

export type Period = {
  start: PartialDate;
  end: PartialDate | "present";
};

export type Profile = {
  name: string;
  /** Professional title, shown next to the name. */
  title: Text;
  summary: Text;
  /** Current availability, for example for an internship. */
  availability?: Text;
  /** Portrait for the Home and About pages. A monogram takes its place until then. */
  photo?: Omit<ProjectImage, "caption">;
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
  title: Text;
  institution: Text;
  location?: Text;
  period: Period;
  description: Text;
};

export type ExperienceKind = "professional" | "academic" | "volunteer";

export type Experience = {
  id: string;
  kind: ExperienceKind;
  organisation: string;
  /** What the organisation is, when the name alone is unclear. */
  context?: Text;
  /** Job title. Omitted when the résumé does not state one. */
  role?: Text;
  period: Period;
  description?: Text;
};

export type Certification = {
  id: string;
  title: string | Text;
  issuer: string;
  date: PartialDate;
  url?: string;
};

export type SpokenLanguage = {
  name: Text;
  /** For example "Native", or a CEFR level such as "B2". */
  level: string | Text;
};

export type SkillCategory =
  "language" | "framework" | "database" | "tool" | "soft";

/** Skills have no score or percentage, by design. */
export type Skill = {
  name: string | Text;
  category: SkillCategory;
};

export type ProjectImage = {
  /** Path inside `public/`, starting with a slash. */
  src: string;
  alt: Text;
  width: number;
  height: number;
  caption?: Text;
};

export type ProjectChallenge = {
  challenge: Text;
  solution: Text;
};

export type Project = {
  /** Used in the address: `/en/projects/<slug>`. */
  slug: string;
  title: string | Text;
  category: Text;
  date: PartialDate;
  /** One or two sentences for the project card. */
  description: Text;
  /** Use the same names as in `skills.ts`, so the Skills page can link here. */
  technologies: string[];
  featured: boolean;
  cover: ProjectImage;
  repositoryUrl?: string;
  demoUrl?: string;
  caseStudy: {
    overview: Text;
    objectives: Text[];
    functionalities: Text[];
    /** What the owner did personally. Essential for group work. */
    contributions: Text[];
    implementation?: Text;
    challenges: ProjectChallenge[];
    learnings: Text[];
    screenshots: ProjectImage[];
  };
};
