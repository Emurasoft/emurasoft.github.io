# Deployment

## Deploy workflow

The help site is deployed to Cloudflare Workers as static assets by `.github/workflows/deploy-workers.yml`. One Bun job installs dependencies, writes `version` from the pushed tag, runs `bun run build` into `dist/web`, runs `bun run check:output` and `bun run check:served-urls`, runs `wrangler deploy` using `wrangler.jsonc`, and then uploads the changed pages to AI Search with `bun run sync:search` (see [AI Search index](#ai-search-index)).

`check:served-urls` fails the deploy if a page or a sitemap still points at a `.html` URL, which would only reach the visitor through an extensionless redirect.

The deploy requires the repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit, Workers Routes: Edit, and Account Settings: Read), `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_AI_SEARCH_API_TOKEN` (AI Search: Edit and AI Search: Run). The AI Search token is separate so that the sync step cannot change the Worker.

The workflow runs only when a tag is pushed; pushes to `main` do not deploy, and the workflow has no `workflow_dispatch` trigger. Push a release tag when the site should be deployed, and the `version` written into the About page is the tag name. The `0.0.0` tag is skipped.

## Worker routing and redirects

The Worker script `src/worker/index.ts` answers `GET` and `HEAD` requests for `/` with a 302 to the Help language named by `Accept-Language` (English when none matches) and sends `Vary: Accept-Language` with it. It also handles the legacy flat Help URLs: it looks up the request path in the generated map `src/worker/redirect-map.ts` and answers a match with a 301 to the current page. Page paths go through the Markdown negotiation described in the next section, and everything else falls through to `env.ASSETS.fetch`, which serves `dist/web` with its normal trailing-slash and 404 behavior. `assets.run_worker_first` in `wrangler.jsonc` runs the Worker for the root, `.html` requests, and page paths under the five language folders; the asset-folder exclusions keep images, theme files, and the Pagefind index on the static-asset path. The built `dist/web/index.html` remains the root page for `astro dev` and `astro preview`. `bun run redirects` regenerates the map from the `_add_to_build` tree and verifies it against the recorded redirect data; generation drops entries whose target no longer exists in `src/content/help`, so a removed page's legacy URLs return 404 instead of redirecting to a dead page. When `_add_to_build/` is absent, `bun run redirects --from-data` rebuilds the map from `scripts/data/legacy-redirects.json`.

## Markdown representations

Every Help page also has a Markdown copy. The static endpoint `src/pages/[lang]/[...path].md.ts` writes one `.md` file per content page: `/en/cmd/file/file_new.md` for a leaf page, `/en/cmd.md` for a section page, and `/en/index.md` for a language home. `src/lib/markdown/representation.ts` rewrites relative links and image paths to the served URLs, replaces each `{toctree}` with a bullet list of child pages, inlines `{include}` files, and applies the `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}` substitutions, so a fetched copy is usable on its own. `scripts/check-output.ts` fails the deploy when a page is missing its `.md` file or a `.md` file has no page.

The Worker answers a page URL with the Markdown copy when `Accept` prefers `text/markdown`, using `preferredRepresentation` in `src/lib/accept-markdown.ts`. It ranks the two representations by quality first, then by the specificity of the matching media range (an exact type over a type wildcard over `*/*`), then by the order of the ranges in the header. A direct `.md` request is served as an asset without negotiating. A page whose `.md` file does not exist, such as Search, General Index, or 404, falls back to HTML, and a malformed `Accept` header never produces an error page. Every negotiated page response carries `Vary: Accept`, so a cache keeps the HTML and Markdown answers to one URL apart. A conditional request with a `.md` copy passes through the asset server's 304, so a revalidated Markdown response stays Markdown instead of falling back to HTML. `public/_headers` serves `.md` as `text/markdown; charset=utf-8` with `X-Robots-Tag: noindex`, and each page's HTML has a `<link rel="alternate" type="text/markdown">` pointing at its copy.

An HTML page response carries a strong `ETag` derived from the page body, and a matching `If-None-Match` returns 304 instead of the page; the Worker asks the asset server for the stored bytes so the tag does not depend on the client's encoding. A Markdown response keeps the ETag of its `.md` asset, which Cloudflare rewrites as weak (`W/"…"`) when it compresses the body.

`assets.run_worker_first` in `wrangler.jsonc` runs the Worker for `/`, `/*.html`, and `/<lang>/*` for all five languages, with `!/<lang>/_images/*`, `!/<lang>/_static/*`, and `!/<lang>/pagefind/*` exclusions so images, theme files, and the Pagefind index stay on the static path.

## Local Help archives and PDFs

`create-artifacts.yml` builds the local Help ZIP archives with Bun from the Astro output and attaches them to the GitHub release on a tag push; a branch push only uploads `archive.zip` as an Actions artifact. Run `bun run build`, then `bun run local-help`, to reproduce the archives locally. The command rewrites `dist/web` into the self-contained tree `dist/local-help/Help/<lang>/` and writes `archive.zip` plus one ZIP per language beside it; it never modifies `dist/web`. The offline pages drop the page contents sidebar and keep the left navigation, along with the right gutter that centers the article. `bun run test:local-help` checks the tree over `file://` with Playwright. PDFs are built by `build-pdf.yml`, which requires Python and WeasyPrint; on a tag push it attaches `emeditor-en.pdf`, `emeditor-ja.pdf`, `emeditor-zh-cn.pdf`, `emeditor-zh-tw.pdf`, and the legacy English `emeditor.pdf` to the GitHub release, so `https://github.com/Emurasoft/emurasoft.github.io/releases/latest/download/emeditor-en.pdf` resolves to the newest release.

## AI Search index

The `search` tool of the help MCP server queries the Cloudflare AI Search instance `emeditor-search`. The help pages are in its folder `help-pages/`. The folder `emeditor-site/` holds pages of emeditor.com, which the `emeditor-site-new` repository uploads; `bun run sync:search` never changes an item outside its own folder. The instance uses built-in storage: it has no website source, so nothing crawls the sitemaps, and it holds only the files we upload. AI Search indexes and bills for every file it receives, including one it already holds, so only changed pages may be uploaded.

`bun run sync:search` compares the Markdown copies in `dist/web` with the index. Each upload stores two metadata fields. `title` is the page's level-one heading, which the MCP server ranks by and shows in the results. `content_hash` is the SHA-256 hash of the title and the page, and a later run uploads the pages whose hash differs, deletes the items whose page is gone, and leaves the rest alone. The index is the only record of what it holds, so a run that fails or is cancelled is completed by the next one. A failure turns the workflow red but does not undo the deploy. An item's key is the folder and the page's path, with a section page written as `help-pages/en/cmd/index.md`, because the MCP server turns the key back into the page URL.

Pages that only repeat other pages are left out, because in a search they take the place of the page that has the answer. The constants at the top of `scripts/lib/search-sync.ts` name them:

- The pages that only list links, such as `cmd.md`, `cmd/edit.md`, and `howto/edit.md`. A section page with text of its own, such as `howto/mcp.md` or an object of the macro reference, stays in the index.
- The pages under `features/`, which announce the new features of versions 4 to 14.
- The glossary entries that only say "see" another entry. The script finds these by their text, because they differ between the languages.
- The list of command IDs and the list of toolbar buttons, whose content is also on the page of each command, and the third-party licenses.

When you add a page that only lists links, add it there. The MCP server can still read a page that is left out. A page that becomes excluded is deleted from the index by the next run.

The instance must declare `title`, `content_hash`, and `page_path` as custom metadata of type text; only the pages of emeditor.com use `page_path`. A change to these fields, the keyword tokenizer, or the search method makes AI Search index every page of both sites again.

After its uploads, a run waits up to 30 minutes for Cloudflare to index them. Cloudflare sometimes fails to index a page, for example when it is out of capacity, and does not try again by itself. The script therefore indexes the failed pages of its own folder again, up to three times, without uploading them again. A page that still fails turns the workflow red, and the next run uploads it again. A large release can take longer than that to index; the script says how many pages were left, and the next run checks them.

To run it locally, set `CLOUDFLARE_AI_SEARCH_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` and build the tag that is deployed, so the index matches the live site.

| Option | Effect |
| --- | --- |
| `--dry-run` | Print what would be uploaded and deleted, and change nothing. |
| `--allow-bulk` | Allow a run that uploads more than half of the built pages, or deletes more than half of the indexed ones. Without it such a run stops before changing anything. Use it by hand to fill an empty index, or after a change to the hash or the title that affects most pages, never in the workflow. |
| `--limit <pages>` | Upload at most this many pages, and delete nothing. |

Do not change the instance's embedding model, chunk settings, or metadata schema, and do not add a data source to it, unless indexing every page again is intended. Do not pause the instance either: a paused instance refuses uploads, and the sync step fails.

## Domains and related services

The Worker attaches `help.emeditor.com` as a Custom Domain through the `routes` entry in `wrangler.jsonc`, so the site is served at that hostname and at https://emeditor-help.makoto-679.workers.dev. Cloudflare manages the DNS record and certificate for the hostname. A Custom Domain cannot be created while a CNAME exists for the hostname, so if the domain is ever re-pointed, delete the existing DNS record first.

`https://help.emeditor.com/mcp` is served by the separate `emeditor-help-mcp` Worker ([repository](https://github.com/Emurasoft/emeditor-help-mcp)) through its `help.emeditor.com/mcp*` route. Worker routes take precedence over Custom Domains, so `/mcp` never reaches the site Worker and no MCP code is needed here.

GitHub Pages is no longer used for this site. The repository still has a Pages site, which organization sites cannot deactivate, but its custom domain was removed and its deploy job is gone, so it is not updated. The custom domain entry must stay removed so GitHub does not claim `help.emeditor.com`.
