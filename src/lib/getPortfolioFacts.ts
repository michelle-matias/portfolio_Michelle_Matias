import { navigation } from "@/content/navigation";
import { aboutPageText, aboutStoryText } from "@/content/pages/about";
import { homePrinciplesText } from "@/content/pages/homePrinciples";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import {
  certifications,
  education,
  experience,
  spokenLanguages,
} from "@/content/resume";
import { skills } from "@/content/skills";
import { localize, type Locale } from "@/lib/i18n";

/** The pages that an answer can point to, without the language. */
export const portfolioPages = [
  ...navigation.map(({ href }) => href),
  ...projects.map(({ slug }) => `/projects/${slug}`),
];

/** Everything the assistant may know: the content that the site publishes. */
export function getPortfolioFacts(locale: Locale) {
  const { name, title, summary, availability, links } = profile;
  const { values, interests, ambitions } = aboutStoryText;

  return localize(
    {
      profile: { name, title, summary, availability, links },
      story: aboutPageText.story,
      values,
      interests,
      ambitions,
      wayOfWorking: [
        homePrinciplesText.description,
        homePrinciplesText.highlight,
      ],
      education,
      experience,
      certifications,
      spokenLanguages,
      skills,
      projects: projects.map((project) => ({
        page: `/projects/${project.slug}`,
        title: project.title,
        category: project.category,
        date: project.date,
        description: project.description,
        technologies: project.technologies,
        overview: project.caseStudy.overview,
        objectives: project.caseStudy.objectives,
        functionalities: project.caseStudy.functionalities,
        contributions: project.caseStudy.contributions,
        implementation: project.caseStudy.implementation,
        challenges: project.caseStudy.challenges,
        learnings: project.caseStudy.learnings,
      })),
    },
    locale,
  );
}
