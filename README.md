# Portfolio — Michelle Matias

Personal resume and portfolio website showcasing technical skills, academic background, professional experience and software development projects. It aims for a professional, elegant, editorial aesthetic and is built with clean architecture and maintainable code in mind.

> **Status:** in development, not published yet. All pages are built, in English and European Portuguese. The remaining work is in the [GitHub issues](https://github.com/michelle-matias/portfolio_Michelle_Matias/issues).

## Technology stack

| Area      | Technology                                            |
| --------- | ----------------------------------------------------- |
| Framework | Next.js 16 (App Router) and React 19                  |
| Language  | TypeScript (strict mode)                              |
| Styling   | Tailwind CSS v4 (CSS-first configuration)             |
| Icons     | Lucide React                                          |
| Quality   | ESLint, Prettier (with Tailwind class sorting)        |
| Testing   | Vitest, React Testing Library and GitHub Actions      |
| Tooling   | npm, Git and GitHub                                   |
| Typefaces | Playfair Display, Inter, JetBrains Mono (`next/font`) |

## Prerequisites

- Node.js 22.12 or newer
- npm 10 or newer

## Installation

```bash
git clone https://github.com/michelle-matias/portfolio_Michelle_Matias.git
cd portfolio_Michelle_Matias
npm install
npm run dev
```

The site is then available at <http://localhost:3000>.

## Environment variables

The contact form and the assistant each need a key. Everything else works without any setting.

### Contact form

The form sends its messages with [Resend](https://resend.com).

| Variable         | Purpose                                |
| ---------------- | -------------------------------------- |
| `RESEND_API_KEY` | API key that sends the form's messages |

1. Create a Resend account with the email address in `src/content/profile.ts`. Without a domain of its own, Resend only delivers to that address.
2. Create an API key that can only send emails.
3. Copy `.env.example` to `.env.local` and add the key. For the published site, add it to the settings of the hosting service. Never commit it.

Without a key, the form tells visitors to write to the email address instead.

### Assistant

"Ask about Michelle" answers questions with [Claude](https://platform.claude.com). It only receives the question and the published content from `src/content/`. The site does not store questions. It is a section of the Home page.

| Variable            | Purpose                            |
| ------------------- | ---------------------------------- |
| `ANTHROPIC_API_KEY` | API key that answers the questions |

1. Create an account, buy a small amount of credit and leave automatic reloading off. The credit is then the most that the assistant can spend.
2. Create an API key and add it in the same places as the key above.
3. Build the site again. Home is prepared during the build and leaves the section out when there is no key.
4. Run `npm run test:assistant` after any change to the content, the instructions or the model. It asks real questions, which costs a few cents at most.

A visitor can ask 10 questions in 10 minutes, and the whole site answers 200 a day. These limits are in `src/lib/askAssistant.ts`. They are counted in the memory of the server, so they restart with it and a host that runs several copies counts in each one. The prepaid credit is the limit that always holds.

## Available commands

| Command                  | Description                                             |
| ------------------------ | ------------------------------------------------------- |
| `npm run dev`            | Start the development server                            |
| `npm run build`          | Create a production build                               |
| `npm run start`          | Serve the production build                              |
| `npm run lint`           | Run ESLint                                              |
| `npm run format`         | Format all files with Prettier                          |
| `npm run format:check`   | Check formatting without changing files                 |
| `npm run typecheck`      | Generate route types and run the TypeScript compiler    |
| `npm run test:browser`   | Check the built site in a browser, after a build        |
| `npm run test`           | Run the tests once                                      |
| `npm run test:watch`     | Run the tests again after every change                  |
| `npm run test:assistant` | Ask the real assistant the test questions (needs a key) |

## Routes

| Path                        | Page               |
| --------------------------- | ------------------ |
| `/<locale>`                 | Home               |
| `/<locale>/about`           | About Me           |
| `/<locale>/skills`          | Technical Skills   |
| `/<locale>/projects`        | Projects           |
| `/<locale>/projects/[slug]` | Project Case Study |
| `/<locale>/resume`          | Résumé             |
| `/<locale>/contact`         | Contact            |

`<locale>` is `en` or `pt`.

Unknown addresses show `not-found.tsx` with a 404 status, and unexpected errors show `error.tsx`, both in `src/app/[locale]/`. `src/app/global-not-found.tsx` covers addresses without a language, such as a missing file. It needs the experimental `globalNotFound` option in `next.config.ts`.

## Languages

The site is in English and European Portuguese (`pt-PT`). It follows the internationalisation guide of Next.js, without an extra library:

- Every page is inside `src/app/[locale]/`, so each language has its own address and is prerendered.
- `src/proxy.ts` sends an address without a language, such as `/about`, to the language the browser prefers, or else to English.
- Each text is written once per language, side by side: `{ en: "Projects", pt: "Projetos" }`. This keeps dates and links in one place, and a missing translation is a type error.
- `localize(value, locale)` from `src/lib/i18n.ts` reads content in one language. Pages get the language and the interface text from `getPageText(params)`.
- The page names in the address are the same in both languages, so the language switch only changes the first part.

## Search and sharing details

`getPageMetadata` in `src/lib/` gives each page its title, description, addresses in both languages and sharing image. The image itself is drawn by `src/app/[locale]/sharing-image.png/route.tsx`, and the sitemap and robots file are in `src/app/`.

These details need the public address of the site. Vercel provides it. On another host, set `SITE_URL`, such as `https://example.com`, before the build. Other builds use the local address.

## Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/          # Feature and bug templates
│   ├── workflows/ci.yml         # Checks that run on every pull request
│   └── pull_request_template.md
├── docs/
│   ├── design/                  # Page mockups (visual references)
│   ├── design-inconsistencies.md
│   ├── design-system.md         # How to use the design tokens
│   └── screenshots/             # Before and after images for pull requests
├── public/                      # Static assets
├── src/
│   ├── app/                     # Application routes, root layout, global styles
│   ├── components/
│   │   ├── layout/              # Shared layout components
│   │   ├── pages/               # Page-specific components
│   │   └── ui/                  # Reusable UI components
│   ├── content/                 # Site content; see its README for the rules
│   ├── lib/                     # Utility functions
│   ├── styles/                  # Design tokens
│   └── types/                   # Type definitions
├── e2e/                         # Browser tests: accessibility and page weight
├── tests/                       # Unit and component tests
├── AGENTS.md                    # Shared rules for AI coding assistants
├── CONTRIBUTING.md              # Issue, branch, commit and pull request rules
├── CLAUDE.md                    # Claude Code-specific instructions
└── DESIGN.md                    # Official design specification
```

## Design

`DESIGN.md` is the official design specification, [`docs/design-system.md`](docs/design-system.md) explains how to use the design tokens, and `docs/design/` holds the page mockups. The mockups use placeholder identity content that must not be reused. Inconsistencies between the design references, and how they were resolved, are recorded in [`docs/design-inconsistencies.md`](docs/design-inconsistencies.md).

## Deployment

The site is made to run on [Vercel](https://vercel.com), connected to this repository. Vercel publishes `main` after every merge and builds a preview for every pull request.

1. Import the repository in Vercel and keep the settings it suggests.
2. Add `RESEND_API_KEY` under **Environment Variables**. Never commit it.
3. Deploy. After changing a variable, redeploy to apply it.

## Current limitations

- The résumé cannot be downloaded yet.

## Testing

Tests live in `tests/`, in files named `*.test.ts` or `*.test.tsx`. They cover data and components. Async server components are not supported by Vitest, so test the functions and components they use instead.

Browser tests live in `e2e/`. They open the built site in Chromium with Playwright. `accessibility.spec.ts` checks every page with axe, in both languages and themes, and `loading.spec.ts` limits how much each page downloads. The first time, install the browser with `npx playwright install chromium`. Then run `npm run build` and `npm run test:browser`. Build with any value in `ANTHROPIC_API_KEY` to include the assistant. These tests never send a question.

GitHub Actions runs linting, the format check, type checking, the tests, the production build and the browser tests on every pull request.

## Development workflow

Work is managed through GitHub milestones, parent issues and sub-issues. Each issue is implemented on its own branch and merged through a pull request. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow and [`AGENTS.md`](AGENTS.md) for the rules that AI coding assistants follow.
