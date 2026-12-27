# Site content

All text of the site lives here, separate from the components. The types are in [`src/types/content.ts`](../types/content.ts).

| File            | Content                                                    |
| --------------- | ---------------------------------------------------------- |
| `profile.ts`    | Name, title, summary and professional links                |
| `interface.ts`  | Labels, titles and other text of the interface             |
| `navigation.ts` | The main links for the header and footer                   |
| `resume.ts`     | Education, experience, certifications and spoken languages |
| `skills.ts`     | Technical and soft skills                                  |
| `pages/`        | Text that appears on one page only                         |
| `projects.ts`   | Projects and their case studies                            |

The assistant answers from these files too, through `src/lib/getPortfolioFacts.ts`.

## Rules

- Write every text in English and European Portuguese: `{ en: "…", pt: "…" }`. Names that never change, such as "GitHub", can be plain text.
- Every fact comes from the owner. Never copy content from the mockups, and never guess a missing value.
- Leave out optional fields, or keep the list empty, until the owner provides the information.
- This repository is public. Do not add a phone number, home address or date of birth. Add an email address only after the owner agrees to publish it.
- Dates are written as `"2025"` or `"2025-10"`. Use `"present"` for something that has not ended.
