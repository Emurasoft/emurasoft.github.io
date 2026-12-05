# Tests

The suites divide the work by layer. Put a new assertion in the cheapest layer that owns the behavior, and do not repeat it in a slower one.

| Layer | Command | Owns |
| --- | --- | --- |
| Unit (`src/`, `scripts/`, `tools/`) | `bun run test` | Algorithms and parsers, error strings, generated URL maps, redirect tables, encoding rules |
| Build checks | `bun run check:i18n`, `bun run check:all`, `bun run check:output` | Catalog completeness, generated output, served URLs, sitemap and noindex |
| Web e2e (`tests/e2e/`) | `bun run test:e2e` | Wrangler routing, resolved links and images, browser wiring (menus, toggles, theme, search) |
| Offline e2e (`tests/offline/`) | `bun run test:local-help` | The `file://` artifact: rewritten links and head tags, embedded search, archive contents |

Browser tests prove wiring and rendered behavior; they do not re-check a rule that a unit test or build check already asserts. For example, `src/lib/root-redirect.test.ts` owns the full locale table, so the browser test only proves Wrangler serves the redirect.

Do not assert exact content totals (redirect counts, page counts, chapter counts) unless the number is contractual. Assert structure instead: non-empty, ordered, within a known prefix.

Playwright runs every web test in two projects, desktop Chromium (1280x800) and mobile Chromium (Pixel 7). A spec that depends on layout must set its own viewport with `page.setViewportSize`; do not rely on the project's viewport.

## Commands

- `bun run test` — unit suite; ignores `tests/**`.
- `bun run test:e2e` — builds the site and runs Playwright.
- `bun run test:local-help` — runs the offline suite; run `bun run build && bun run local-help` first.
