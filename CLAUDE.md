# EmEditor Help

Astro project for [https://help.emeditor.com/](https://help.emeditor.com/), built with Bun and deployed to Cloudflare Workers.

The Help content lives in the Astro project: Markdown is under `src/content/help/<lang>/` and images under `public/<lang>/_images/`.

Detailed notes for styling, the build, and deployment live in `docs/`. Read the linked doc before changing that area.

# Styling

Tailwind CSS v4 through `@tailwindcss/vite`. Use the theme tokens and the spacing scale, and do not introduce raw colors or pixel values in markup. See [docs/styling.md](docs/styling.md).

# Localization

UI strings (everything except the Help Markdown) live in `src/i18n/<lang>.toml`, one file per language, plus `src/i18n/shared.toml` for values that are not keyed by page language. Add or change a key in all five language files, then run `bun run check:i18n`; `bun run build` runs the same validator through the `prebuild` script.

# Markdown images

Every Markdown image must have alt text. Write `![Clear All Bookmarks](../../images/bookmarkclear.webp)`, never `![](...)`, and make the text a short phrase in the page's language that describes the command, dialog box, or screenshot rather than the file name or the image pixels.

The one exception is a decorative icon that sits immediately before its command link, such as `![](../../images/filenew.webp)[New Text](../../cmd/file/file_new)`. Leave its alt empty so a screen reader does not announce the command twice.

`bun run check:alt-text` fails when a Markdown image has an empty alt and is not immediately followed by a link.

# Mac shortcut keys

The "(Mac)" shortcut line of the command pages and the tables of `howto/mac/mac_shortcuts.md` (en, ja, ko, zh-cn, zh-tw) are generated from the default keys of EmEditor for Mac, `EmEditor/mac/src/EEKeyTable.mm` of the EmEditor source. Do not edit them by hand. When that table changes, or a command page is added, run `python tools/mac-shortcuts/update.py <EmEditor source> --write`, then run it again without `--write`: it must report no pages out of date. Without `--write` the script is a check, and exits with 1 when the help is behind.

# Build

The site is built with Bun, and `bun run build` writes `dist/web`. See [docs/build.md](docs/build.md) for the install step, `.bun-version`, and the sidebar navigation output.

# Deployment

The site is deployed to Cloudflare Workers by `.github/workflows/deploy-workers.yml` when a tag is pushed. See [docs/deployment.md](docs/deployment.md) for Worker routing, redirects, archives, secrets, and domains.
