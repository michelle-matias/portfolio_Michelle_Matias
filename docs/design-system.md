# Using the design system

[`DESIGN.md`](../DESIGN.md) says how the site should look. This guide says how to apply it in code. Every value lives in [`src/styles/tokens.css`](../src/styles/tokens.css), and the defaults for HTML elements live in [`src/app/globals.css`](../src/app/globals.css).

## How tokens are organised

| Layer   | Example             | Use it in components? |
| ------- | ------------------- | --------------------- |
| Palette | `--palette-mauve`   | No                    |
| Roles   | `--role-accent`     | Only in custom CSS    |
| Theme   | `bg-accent` (class) | Yes                   |

Components ask for a role, such as "accent" or "muted text", and never for a colour. Each role holds a light and a dark value, so components work in both themes without extra styling.

Tailwind's own colours, fonts, type sizes, radii, shadows and breakpoints are removed. A class such as `bg-pink-200` or `text-xl` therefore does nothing.

## Colours

Contrast is measured on the ivory canvas. Normal text needs 4.5:1, and control borders need 3:1.

| Classes                                | Purpose                                        | Contrast |
| -------------------------------------- | ---------------------------------------------- | -------- |
| `bg-canvas`                            | Page background                                |          |
| `bg-surface`                           | Cards                                          |          |
| `bg-surface-soft`, `bg-surface-strong` | Soft fills, tags and hover states              |          |
| `text-text`                            | Main text                                      | 13.35:1  |
| `text-text-muted`                      | Secondary text                                 | 6.12:1   |
| `inverse`, `text-text-inverse`         | Light text on the dark plum plane              | 13.35:1  |
| `text-accent`, `bg-accent`             | Links, primary buttons, emphasis               | 5.80:1   |
| `text-on-accent`                       | Text on `bg-accent`                            | 5.80:1   |
| `bg-decorative`, `border-decorative`   | Decoration. As text only on `inverse` (4.89:1) | 2.73:1   |
| `border-border`                        | Hairlines and card borders                     | 1.27:1   |
| `border-border-control`                | Borders of form fields and controls            | 3.82:1   |
| `text-success`                         | Success messages                               | 5.90:1   |
| `text-warning`                         | Warnings                                       | 5.93:1   |
| `text-error`                           | Errors                                         | 6.06:1   |

Never use colour as the only way to show a state.

The contrast values above are for the light theme. `tests/contrast.test.ts` checks the main combinations in both themes.

### Dark theme

- Write a role with `light-dark(<light>, <dark>)`, both in `tokens.css`. Use the same value for both only when it works on both backgrounds.
- The site follows the system setting until the visitor uses the switch in the header. The choice is saved in the browser.
- `src/lib/theme.ts` sets `data-theme` on `<html>` before the first paint. Do not read the theme in components to choose colours.
- Check every new component in both themes.

### Printing

Printed pages always use the light theme on white, without the header and footer. Hide other screen-only parts with `print:hidden`.

## Typography

| Class              | Font to combine with | Use                         |
| ------------------ | -------------------- | --------------------------- |
| `text-display`     | `font-display`       | Page title (`h1`)           |
| `text-headline-lg` | `font-display`       | Section title (`h2`)        |
| `text-headline-md` | `font-display`       | Subsection title (`h3`)     |
| `text-headline-sm` | `font-display`       | Card title (`h4`)           |
| `text-body-lg`     | `font-sans`          | Introductions               |
| `text-body-md`     | `font-sans`          | Default text                |
| `text-body-sm`     | `font-sans`          | Captions and notes          |
| `text-button`      | `font-sans`          | Buttons                     |
| `text-code-lg`     | `font-mono`          | Labels and code             |
| `text-code-sm`     | `font-mono`          | Technology tags and details |

`h1` to `h4` already have these styles. Choose the heading level from the page structure, and add a class if it should look different. `text-display` and `text-headline-lg` change size at the tablet breakpoint by themselves.

## Layout

- `page-container` centres content, up to 1280px wide, with responsive side margins.
- `page-section` adds the vertical space between sections.
- `max-w-prose` limits long text to a comfortable line length.
- `gap-gutter` and `gap-gutter-lg` separate grid columns. `space-xs` to `space-xl` are the named spacing steps, as in `mt-space-md`.

Write styles for mobile first, then add `md:` from 768px and `lg:` from 1024px.

`SiteShell` in `src/components/layout/` adds the skip link, the header, the `<main>` element and the footer around every page. Pages start with their content and never add their own `<main>`. The links come from `src/content/navigation.ts`.

Start each grid with `grid-cols-1`, also when it only has columns on larger screens. Without it, one long word can make the page wider than a small screen. Use `tall-screen:` for anything that stays in place while scrolling, so that it does not cover a small or enlarged window.

## Shape, depth and motion

- `rounded-full` for buttons, tags and single-line fields. `rounded-md` or `rounded-lg` for cards.
- `arch` for portraits and project previews.
- `shadow-card` at rest, `shadow-raised` on hover and `shadow-button` for primary buttons on hover.
- `inverse` for the dark footer and code snippets. It sets the background, the text and a lighter focus outline together.
- `glass` for floating bars, together with `border`.
- `bg-panel` for the soft gradient of call-to-action panels.
- `transition-colors`, `transition-transform` and similar classes use the shared duration and easing. Reduced motion is handled globally.
- `enter` fades an element in once, when it appears. `SiteShell` uses it for every page, so only menus and dialogs need it.
- `reveal` fades an element in while it scrolls into view. Use it on cards and panels below the first screen, never on text that opens a page. It needs no JavaScript, and browsers without scroll timelines show the content at once.

## States

- **Focus:** every element gets a mauve outline from the global styles. Do not remove it.
- **Disabled:** use `disabled` or `aria-disabled="true"`, which are styled globally.
- **Hover and active:** change the colour role or the shadow, as described in `DESIGN.md`.

## Components

Shared components live in `src/components/ui/`. The comments in each file describe the options.

| Component        | Use it for                                                              |
| ---------------- | ----------------------------------------------------------------------- |
| `Button`         | Actions. `variant` is `primary` (default) or `secondary`                |
| `ButtonLink`     | Navigation that looks like a button, with the same variants             |
| `IconButton`     | Actions shown only as an icon. `label` is required                      |
| `Tag`, `TagList` | Technologies. `TagList` needs a `label` for screen readers              |
| `Badge`          | A short status, such as availability                                    |
| `SectionHeading` | Page and section titles. Set `level` from the page structure            |
| `Card`           | White container. Add `interactive` only when it contains a link         |
| `ArchedImage`    | Portraits and previews. Set the shape with a class such as `aspect-4/5` |
| `ProjectCard`    | A project on the Home and Projects pages                                |
| `Timeline`       | Education and experience                                                |
| `CodeSnippet`    | Decoration only, because screen readers skip it                         |

```tsx
<SectionHeading label="Selected work" title="Projects" />
<ButtonLink href={addLocale("/projects", locale)}>Explore My Projects</ButtonLink>
<TagList label="Technologies" tags={project.technologies} />
```

Use one primary button per section, and make the others secondary.

For hover styles on controls, use `enabled-hover:` instead of `hover:`, so that disabled controls do not react.

High contrast modes remove background colours. `globals.css` gives elements with `aria-current` or `aria-pressed="true"` a visible background there, so mark a selected control with one of these attributes.

## Component styles

- Put reusable components in `src/components/ui/` and style them with the classes above.
- Reuse an existing component before creating a new one.
- Avoid arbitrary values such as `text-[17px]`. If a value is missing, add a token.

## Adding or changing a token

1. Check that no existing role fits.
2. Add the value to `:root` as a role, then expose it in `@theme`.
3. Check the contrast of every combination it is used in.
4. Add the combination to `tests/contrast.test.ts`.
5. Update `DESIGN.md` and this guide in the same pull request. Changes to the visual identity need the owner's approval.
