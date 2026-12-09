---
name: edit-page
description: Edit an existing EmEditor Help Markdown page under src/content/help, including adding an image beside it in public/<lang>/_images. Use this skill whenever the user asks to change, update, fix, reword, expand, trim, or correct a Help page. It is not for creating, translating, renaming, moving, or deleting a page.
---

# Edit page

Change one existing Help Markdown page without changing its URL. The file stays where it is and only its body changes; the docname is the URL, so it is not editable. `add-page` creates pages, and `localization` translates them.

## Inputs

| Input | Meaning |
| --- | --- |
| `page` | The page to edit: a Help URL such as `/ja/cmd/file/file_new`, a docname such as `cmd/file/file_new`, a path under `src/content/help/<lang>/`, or the page's `.md` file. |
| `change` | What to change, in the user's words. |

Both are required. When one is missing, ask for it before reading anything.

## 1. Resolve the page

Run the localization helper from the repository root:

```sh
bun .claude/skills/localization/scripts/localize.ts variants <page>
```

It prints one JSON object with the docname, the English `source` and its `sourceLastCommit`, and the `variants` keyed by language. Each found variant carries its own `path` and language-prefixed `url`. It matches pages by docname, not by folder name.

Pick the file:

- A repo path names the file directly when it is under `src/content/help/<language>/`; a path outside those folders is rejected.
- A URL or docname names the same docname in every language. Take the language from a URL prefix such as `/ja/...` or a hostname, and default to `en` when neither names one. Read `variants[<language>].path` and `variants[<language>].url`.
- When that language reports `found: false`, stop and say the page has no file in that language. Do not translate one from English; that is the `localization` skill.

Stop and show the candidates when the input is ambiguous, such as a URL with no language prefix that could name more than one language.

## 2. Print the preflight report

Read the file and report these before editing:

| Field | Where it comes from |
| --- | --- |
| File and URL | The resolution above |
| Language | The first folder under `src/content/help/` |
| Docname | The path below the language folder without `.md`; it is also the URL |
| Title | The first level-1 heading in the body |
| Variants | The `variants` report |
| Inbound links | `bun .claude/skills/localization/scripts/localize.ts links <docname>` |
| Section index | The index page that owns this page: `<folder>/index.md`, or the parent folder's `index.md` for an `index.md` page; whether its `{toctree}` lists the docname |

Help pages have no frontmatter: the first H1 is the title used by the `<title>`, the sidebar label, breadcrumbs, previous/next, the content index, and search. There is no `pageName`, `description`, `date`, `thumbnail`, or `sourceRevision` field to keep in sync.

Inbound links are body links only. A `{toctree}` entry is navigation, not a body link, so `links` does not report it. Read the parent `index.md` yourself when the change could affect navigation.

If the request is still ambiguous after this report, stop and ask. That covers several pages matching the input and a request that could mean a URL change.

## 3. Edit the page

Apply the change with the Edit tool. The first level-1 heading must remain: the build throws `<path> has no level-1 heading` without it. Do not add frontmatter; the site reads none of it.

Do not change the docname, move the file, or change its language folder. The docname is the URL and the compatibility boundary, so a request to rename or move the page is a separate change with link, `{toctree}`, sitemap, and legacy redirect work (`scripts/build-redirects.ts`). Stop and say so rather than renaming the file.

Follow `.claude/skills/localization/references/page-rules.md` for the Markdown rules. In short:

- Match the page's existing voice and heading style. The Help uses sentence case for headings and second person for instructions.
- Do not hard-wrap prose: one paragraph per line. When editing an existing page, keep its existing line breaks outside the lines the change touches.
- Preserve CRLF line endings and the final newline.
- Keep internal links relative and identical to the English page, such as `../tools/all_commands` or `file_save`. Never add a `/ja/`, `/ko/`, or `/zh-tw/` prefix.
- Keep fenced code blocks, their info strings, inline code, HTML tags and attributes, heading anchors such as `{#commandline-options}`, Markdown escapes, numbers, and product names as written.
- Keep every `{toctree}` fence and `{include}` path intact, and change only the entries the request names. Keep `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}` tokens as written; an unknown directive or substitution fails the build.
- Keep table cell counts consistent; `bun run check:markdown` rejects a ragged row.
- Do not add CSS classes to Markdown; the `.body` prose layer in `src/styles/global.css` styles the rendered page.

Read `src/lib/toctree.ts` before changing a `{toctree}` marker. A malformed marker fails the build, and a removed entry removes the page from the sidebar and previous/next order.

### Adding an image

Help images live in `public/<lang>/_images/`, one copy per language. A Markdown image reference is relative, such as `../../images/bookmarkclear.webp` or `../images/filesaveexit.webp`. The build ignores the directory and resolves the basename in the edited page's own language folder, then serves it from `/<lang>/_images/<basename>`, so never point a page at another language's folder.

To add an image:

1. Put the source image in `public/<lang>/_images/` with a clear basename. Use the language of the page being edited. A localized screenshot may use its own basename in that language's folder; do not copy it over another language's image or point the page at another language's folder.
2. Convert it in place from the repository root:

   ```powershell
   bun run webp --dir public/en/_images
   ```

   Replace `en` with the edited page's language. The converter writes `<name>.webp` and deletes the source; with no `--dir`, it converts every language folder.
3. Reference it with Markdown image syntax, using the relative prefix the neighbouring pages use, such as `![Clear All Bookmarks](../../images/bookmarkclear.webp)`. Only the basename matters.
4. Run `bun run webp:refs` only when an existing Markdown destination still names a `.png`, `.jpg`, or `.jpeg`; a new reference should name the `.webp` file directly.

The build reads the WebP header for the intrinsic `width` and `height` and adds `loading="lazy"`. A missing image fails the build with `Unresolved internal image`. A raw `<img>` element must declare both `width` and `height`.

Alt text follows `CLAUDE.md`: a short phrase in the page's language that describes the command, dialog box, or screenshot, not the file name or the pixels. The one exception is a decorative icon immediately before its command link, such as `![](../../images/filesaveexit.webp)[Save and Close command](../cmd/file/file_save_exit)`, which keeps an empty alt so a screen reader does not announce the command twice.

This edit touches one language. Carrying the same change into the other languages is the `localization` skill's job, not a reason to edit them here.

## 4. Validate

After the edit is in place, run:

```powershell
bun run check:markdown
bun run check:alt-text
bun run build
```

Then, when the edit adds or changes an internal link, an image, a `{toctree}` entry, or an `{include}`, run the built-output link check:

```powershell
bun run check:links dist/web
```

`check:markdown` enforces a final newline, no lone CR, no trailing spaces, no run of blank lines, no leading tabs, no invisible spaces, no `.md` suffix on a relative link, and a consistent cell count in every table. `check:alt-text` rejects an empty alt unless the image is a decorative icon immediately before its link. `bun run build` renders the page, requires the H1, resolves images, and parses every `{toctree}`; its `prebuild` step also runs `check:i18n`. `check:links` scans the built HTML for missing internal links and images.

`bun --bun run lint` says nothing about a Markdown page: oxlint does not parse Markdown and oxfmt ignores `**/*.md`. A clean lint does not mean the page is valid.

`bun run check:all` runs the full post-build gate when a broader check is warranted.

A page that has never been committed makes `bun run build` fail with `Missing Git date … Commit the file first`, because the sitemap reads each page's Git date. Report that as a prerequisite and stop; do not commit on the skill's behalf.

Fix failures the edit caused. Report a failure that predates the edit without changing unrelated content.

## 5. Report

Report, in this order:

1. One line naming the page and what changed.
2. A table with the language, the file, the URL, and each section or field that changed.
3. The side effects: a first-H1 change reaches the `<title>`, the sidebar label, breadcrumbs, previous/next, the content index, and search; a `{toctree}` change moves the page in the sidebar and previous/next order; an image change reaches the page assets and the build's image resolution.
4. The `bun run check:markdown`, `bun run check:alt-text`, `bun run build`, and any `bun run check:links dist/web` outcomes.

The working tree holds the change. Do not commit, push, or open a pull request.

## When not to use it

- Creating a page; `add-page` writes the five-language scaffold and its `{toctree}` entry.
- Translating or syncing a page; the `localization` skill owns that.
- Renaming or moving a page, or changing its URL; that needs link, `{toctree}`, sitemap, and legacy redirect work.
- Deleting a page.
- Editing `src/i18n` TOML, `.astro` components, or a non-Help route under `src/pages/`.
- Previewing the page; the `playwright-check` skill covers that.
