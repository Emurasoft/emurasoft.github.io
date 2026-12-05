# Styling

Styling uses Tailwind CSS v4 through the `@tailwindcss/vite` plugin. Compose utility classes in `.astro` files; there is no `tailwind.config.*` file and no hand-written component stylesheet.

## Theme and tokens

- Put the palette, fonts, container widths, and breakpoint in the `@theme` block of `src/styles/global.css`. Do not introduce new color values in markup.
- Use the semantic color tokens (`bg-surface`, `text-ink`, `text-link`, `border-line`, and so on). They follow the light, dark, and darkest modes through the `data-mode` attribute, so no per-mode color classes are needed.
- Use the spacing scale (`p-4`, `mb-20`) or rem arbitrary values (`w-[1.3rem]`). Do not write pixel values.

## Utilities and custom CSS

- Prefer utilities over custom CSS. When a stylesheet rule is necessary, write it with `@apply` and the theme tokens.
- Markdown-rendered content is styled by the `.body` prose layer in `src/styles/global.css`. Edit that layer instead of adding classes to Markdown files.

## Test and script hooks

- Keep the ids and classes that `src/scripts/help.ts` and the Playwright tests select.
