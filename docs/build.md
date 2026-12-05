# Build

The site is built with Bun.

## Local build

The site is built with Bun: run `bun install --frozen-lockfile`, then `bun run build`, which writes `dist/web`. The GitHub Actions workflows install Bun from `.bun-version`, which names a minor version (`1.4`) so CI takes the newest patch release; a local Bun installation does not read the file.

## Markdown output

The build writes a Markdown representation beside every page, through the static endpoint `src/pages/[lang]/[...path].md.ts`: `dist/web/en/cmd/file/file_new.md` for a leaf page, `en/cmd.md` for a section page, and `en/index.md` for a language home. `src/lib/markdown/representation.ts` makes each copy self-contained by rewriting links and images, expanding toctrees and includes, and applying substitutions; `docs/deployment.md` covers how the Worker serves them. `bun run check:output` verifies that every page has its `.md` file and that no extra `.md` file exists.

## Sidebar navigation output

The build also writes one `_astro/sidebar-nav-<lang>.<hash>.js` per language. `src/lib/sidebar-nav.ts` serializes that language's section links, and `src/integrations/sidebar-nav.ts` writes the file in `astro:build:done`; the integration must stay registered before the Pagefind integration. Every page loads the script to draw the current section's sidebar branch, and `bun run local-help` filters the omitted third-party license link out of its payload.

## Local Help archive

`bun run local-help` rewrites `dist/web` into the offline tree. The rewrite drops the breadcrumb trail from every page, since the sidebar provides the same navigation and the trail is the largest repeated block on each page; the web output keeps it.

The archived pages omit optional end tags (`</p>`, `</li>`, `</td>`, `</head>`, ...). The link validator checks each page's rewritten markup before the minifier runs, because `node-html-parser` mis-parses the omitted tags; a missing target still fails the build with `unresolved <url>` and no archives are written.
