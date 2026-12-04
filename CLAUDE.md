# EmEditor Help

Astro project for [https://help.emeditor.com/](https://help.emeditor.com/), built with Bun and deployed to Cloudflare Workers.

The Help content lives in the Astro project: Markdown is under `src/content/help/<lang>/` and images under `public/<lang>/_images/`.

# Styling

Styling uses Tailwind CSS v4 through the `@tailwindcss/vite` plugin. Compose utility classes in `.astro` files; there is no `tailwind.config.*` file and no hand-written component stylesheet.

- Put the palette, fonts, container widths, and breakpoint in the `@theme` block of `src/styles/global.css`. Do not introduce new color values in markup.
- Use the semantic color tokens (`bg-surface`, `text-ink`, `text-link`, `border-line`, and so on). They follow the light, dark, and darkest modes through the `data-mode` attribute, so no per-mode color classes are needed.
- Use the spacing scale (`p-4`, `mb-20`) or rem arbitrary values (`w-[1.3rem]`). Do not write pixel values.
- Prefer utilities over custom CSS. When a stylesheet rule is necessary, write it with `@apply` and the theme tokens.
- Markdown-rendered content is styled by the `.body` prose layer in `src/styles/global.css`. Edit that layer instead of adding classes to Markdown files.
- Keep the ids and classes that `src/scripts/help.ts` and the Playwright tests select.

# Localization

UI strings (everything except the Help Markdown) live in `src/i18n/<lang>.toml`, one file per language, plus `src/i18n/shared.toml` for values that are not keyed by page language. Add or change a key in all five language files, then run `bun run check:i18n`; `bun run build` runs the same validator through the `prebuild` script.

# Markdown images

Every Markdown image must have alt text. Write `![Clear All Bookmarks](../../images/bookmarkclear.webp)`, never `![](...)`, and make the text a short phrase in the page's language that describes the command, dialog box, or screenshot rather than the file name or the image pixels.

The one exception is a decorative icon that sits immediately before its command link, such as `![](../../images/filenew.webp)[New Text](../../cmd/file/file_new)`. Leave its alt empty so a screen reader does not announce the command twice.

`bun run check:alt-text` fails when a Markdown image has an empty alt and is not immediately followed by a link.

# Build instructions

The site is built with Bun: run `bun install --frozen-lockfile`, then `bun run build`, which writes `dist/web`. The GitHub Actions workflows install Bun from `.bun-version`, which names a minor version (`1.4`) so CI takes the newest patch release; a local Bun installation does not read the file.

The build also writes one `_astro/sidebar-nav-<lang>.<hash>.js` per language. `src/lib/sidebar-nav.ts` serializes that language's section links, and `src/integrations/sidebar-nav.ts` writes the file in `astro:build:done`; the integration must stay registered before the Pagefind integration. Every page loads the script to draw the current section's sidebar branch, and `bun run local-help` filters the omitted third-party license link out of its payload.

# Deployment

The help site is deployed to Cloudflare Workers as static assets by `.github/workflows/deploy-workers.yml`. One Bun job installs dependencies, writes `version` from the dispatched ref, runs `bun run build` into `dist/web`, runs `bun run check:output` and `bun run check:served-urls`, and then runs `wrangler deploy` using `wrangler.jsonc`.

The Worker script `src/worker/index.ts` answers `GET` and `HEAD` requests for `/` with a 302 to the Help language named by `Accept-Language` (English when none matches) and sends `Vary: Accept-Language` with it. It also handles the legacy flat Help URLs: it looks up the request path in the generated map `src/worker/redirect-map.ts` and answers a match with a 301 to the current page; anything else falls through to `env.ASSETS.fetch`, which serves `dist/web` with its normal trailing-slash and 404 behavior. `assets.run_worker_first` in `wrangler.jsonc` is `["/", "/*.html"]`, so the Worker answers the root and legacy `.html` requests while pages, images, stylesheets, and search requests keep the static-asset path. The built `dist/web/index.html` remains the root page for `astro dev` and `astro preview`. `bun run redirects` regenerates the map from the `_add_to_build` tree and verifies it against the recorded redirect data; generation drops entries whose target no longer exists in `src/content/help`, so a removed page's legacy URLs return 404 instead of redirecting to a dead page. When `_add_to_build/` is absent, `bun run redirects --from-data` rebuilds the map from `scripts/data/legacy-redirects.json`.

`check:served-urls` fails the deploy if a page or a sitemap still points at a `.html` URL, which would only reach the visitor through an extensionless redirect.

The deploy requires the repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit, Workers Routes: Edit, and Account Settings: Read) and `CLOUDFLARE_ACCOUNT_ID`.

The workflow runs only on manual dispatch; pushes to `main` and tags do not deploy. Dispatch a release tag so the `version` written into the About page is the release number; dispatching a branch writes the branch name.

`create-artifacts.yml` builds the local Help ZIP archives with Bun from the Astro output and attaches them to the GitHub release on a tag push; a branch dispatch only uploads `archive.zip` as an Actions artifact. Run `bun run build`, then `bun run local-help`, to reproduce the archives locally. The command rewrites `dist/web` into the self-contained tree `dist/local-help/Help/<lang>/` and writes `archive.zip` plus one ZIP per language beside it; it never modifies `dist/web`. `bun run test:local-help` checks the tree over `file://` with Playwright. PDFs are built by `build-pdf-weasyprint.yml`, which requires Python and WeasyPrint.

The Worker attaches `help.emeditor.com` as a Custom Domain through the `routes` entry in `wrangler.jsonc`, so the site is served at that hostname and at https://emeditor-help.makoto-679.workers.dev. Cloudflare manages the DNS record and certificate for the hostname. A Custom Domain cannot be created while a CNAME exists for the hostname, so if the domain is ever re-pointed, delete the existing DNS record first.

`https://help.emeditor.com/mcp` is served by the separate `emeditor-help-mcp` Worker ([repository](https://github.com/Emurasoft/emeditor-help-mcp)) through its `help.emeditor.com/mcp*` route. Worker routes take precedence over Custom Domains, so `/mcp` never reaches the site Worker and no MCP code is needed here.

GitHub Pages is no longer used for this site. The repository still has a Pages site, which organization sites cannot deactivate, but its custom domain was removed and its deploy job is gone, so it is not updated. The custom domain entry must stay removed so GitHub does not claim `help.emeditor.com`.
