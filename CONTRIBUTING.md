# Contributing

This guide describes how work moves from an idea to the `main` branch. It applies to people and to AI coding agents.

## Workflow

1. **Start from an issue.** Every change has a GitHub issue. Check that the issues it depends on are closed.
2. **Create a branch** from the latest `main`.
3. **Implement only the scope of the issue.** Open a new issue for anything else you find.
4. **Verify the change** with the checks listed under [Verification](#verification).
5. **Review the complete diff** before committing.
6. **Open a pull request** linked to the issue.
7. **Wait for review.** The repository owner approves and merges. Dependent work starts after the merge.

Never push directly to `main`, never merge your own pull request without the owner's approval, and never combine unrelated issues in one pull request.

## Issues

Use the templates in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/). Search existing issues first, and update one that already covers the work instead of creating a duplicate.

Titles follow `[Category] Concise description of the task`, for example `[Projects] Implement project gallery page`.

Every issue contains these sections:

| Section              | Content                                                   |
| -------------------- | --------------------------------------------------------- |
| Overview             | Purpose of the issue and the problem it addresses         |
| Requirements         | Expected functionality, visual and technical requirements |
| Implementation Tasks | Checklist of the steps                                    |
| Acceptance Criteria  | Checklist that decides when the issue is complete         |
| Dependencies         | Related or blocking issues                                |
| Design References    | Mockups, design documentation or screenshots              |
| Technical Notes      | Architectural considerations and constraints              |

Assign each issue to a milestone. Record blocking issues in GitHub's **Relationships** panel as well as in the text. Larger pages have a parent issue titled `[EPIC]` with sub-issues.

### Labels

| Label           | Use for                                   |
| --------------- | ----------------------------------------- |
| `design`        | Visual design and design system           |
| `frontend`      | Pages, components and interface code      |
| `enhancement`   | New functionality                         |
| `accessibility` | WCAG 2.2 AA and inclusive design          |
| `bug`           | Something that does not work              |
| `documentation` | Documentation and written content         |
| `testing`       | Automated and manual testing              |
| `performance`   | Loading speed and Core Web Vitals         |
| `refactoring`   | Code improvement without behaviour change |

The `page:*` labels group the parent issues and homepage issues by page.

## Branches

Use `<type>/<issue-number>-short-description`, in lowercase with hyphens.

| Type        | Use for                            | Example                              |
| ----------- | ---------------------------------- | ------------------------------------ |
| `feat/`     | New functionality                  | `feat/12-project-gallery`            |
| `fix/`      | Bug fixes                          | `fix/34-mobile-navigation-overflow`  |
| `refactor/` | Restructuring without new features | `refactor/40-centralise-tokens`      |
| `docs/`     | Documentation                      | `docs/17-contribution-guide`         |
| `test/`     | Tests and test configuration       | `test/21-project-filtering-coverage` |

## Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>: <description>`, written in the imperative and in lowercase.

```text
feat: implement project gallery
fix: resolve mobile navigation overflow
refactor: centralise design tokens
style: improve project card spacing
test: add project filtering tests
docs: update project contribution guidelines
```

Use `chore:` for tooling and dependencies. Keep each commit focused on one logical change.

## Pull requests

Titles follow `[Category] Concise description of the implementation (#issue-number)`, for example `[Projects] Implement project gallery page (#28)`.

The description contains these sections, in this order:

1. **Overview:** the purpose of the pull request.
2. **Related Issue:** `Closes #ISSUE_NUMBER`.
3. **Changes Implemented:** primary changes, new or updated components, and architectural decisions.
4. **Design & UI Changes:** visual changes and how they follow the design system.
5. **Screenshots:** before and after, on desktop and mobile, for visual changes. Store them in `docs/screenshots/<issue>/`.
6. **Testing & Validation:** the checks performed and their actual results.
7. **Checklist:** see below.
8. **Additional Notes:** limitations, known issues, decisions and follow-up work.

### Checklist

Tick an item only after verifying it. If an item does not apply, leave it unticked and say why.

- [ ] Implementation meets the issue's acceptance criteria.
- [ ] Existing functionality remains intact.
- [ ] Design system guidelines are followed, with no design values outside the tokens.
- [ ] Desktop and mobile layouts have been verified where applicable.
- [ ] Accessibility has been considered (semantic HTML, keyboard and screen reader).
- [ ] Linting and the format check pass.
- [ ] Type checking passes.
- [ ] Relevant automated tests pass.
- [ ] Production build passes.
- [ ] Documentation has been updated where necessary.
- [ ] No unrelated changes, exposed secrets or invented personal information are included.

## Verification

Run every check that `package.json` provides, and report the real results:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

GitHub Actions runs the same checks on every pull request.

For visual changes, also check the page at 375px, 768px and 1280px wide, using only the keyboard, and with reduced motion enabled.

## Content and privacy

- Never invent personal information, projects, experience or achievements. The people and figures in the mockups are fictional.
- Never commit secrets. Keep them in environment files that Git ignores.
- This repository is public. Publish personal details only with the owner's approval.
