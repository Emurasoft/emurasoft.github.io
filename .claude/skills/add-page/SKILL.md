---
name: add-page
description: Create a new blank EmEditor Help page in all five site languages under src/content/help, with the title as its only H1 and an entry in the parent section's {toctree}. Use this skill whenever the user asks to create, add, or scaffold a Help page or topic. It is not for updating, translating, renaming, or deleting an existing page.
---

# Add page

Create a blank Help page at one docname in every site language. Each file contains only an H1 carrying the translated title, so the heading supplies the page title and the body is left for the developer to write later. The skill also appends the new docname to the parent section's `{toctree}`, which is what makes the page reachable from the sidebar. It only adds pages, and never updates, renames, or deletes one.

## Inputs

| Input | Meaning |
| --- | --- |
| `title` | The English page title. It becomes the body H1, and the page title follows that heading. |
| `docname` | The language-relative page path, such as `cmd/bookmarks/bookmark_clear`. The file is `src/content/help/<lang>/<docname>.md`. A docname ending in `/index` creates a section landing page. |

Both are required. Accept a leading or trailing slash, backslashes, and a trailing `.md` by normalizing them, but never accept a leading language segment: the docname is applied to every language, so `ja/cmd/bookmarks/x` is wrong and `cmd/bookmarks/x` is right. Each segment uses lowercase letters and digits, with underscores and hyphens allowed.

When the user gives one input but not the other, ask for the missing one before doing anything else. If the supplied title is not English, stop and ask for the English title first.

## Workflow

1. Translate the title into the other four languages following the rules below.
2. Run the helper from the repository root with the PowerShell tool to get a plan path unique to this run:

   ```powershell
   pwsh -NoProfile -File .claude/skills/scripts/new-temp-plan.ps1 add-page
   ```

   It prints an absolute path such as `C:\Users\<you>\AppData\Local\Temp\add-page-k3m7\plan.json`. Use that exact path with the Write tool and keep it for step 3; do not shorten it to `%TEMP%` or any other shorthand. The file has exactly two keys:

   ```json
   {
     "docname": "cmd/bookmarks/bookmark_clear",
     "titles": {
       "en": "Clear All Bookmarks in This Document command",
       "ja": "...",
       "ko": "...",
       "zh-cn": "...",
       "zh-tw": "..."
     }
   }
   ```

3. Run the script from the repository root with the PowerShell tool, using the path printed in step 2 in place of `<printed path>`. Run it with `--dry-run` first when the docname or its parent section is uncertain:

   ```powershell
   bun .claude/skills/add-page/scripts/add-page.ts "<printed path>" --dry-run
   bun .claude/skills/add-page/scripts/add-page.ts "<printed path>"
   ```

   After the last invocation exits successfully, delete the temporary plan file and its now-empty folder:

   ```powershell
   Remove-Item -LiteralPath "<printed path>"
   Remove-Item -LiteralPath (Split-Path -Parent "<printed path>")
   ```

   Never reuse the folder for another page or another session; the helper gives every run its own.

4. Run the Markdown check:

   ```powershell
   bun run check:markdown
   ```

   Do not run `bun run build` yet. The sitemap reads each page's Git date and throws `Missing Git date … Commit the file first` for an untracked page, so the build cannot pass until the new files are committed. Do not commit on the skill's behalf; tell the user to run `bun run build` after committing.

5. Report the result as described under Report.
6. Make the preview offer described under Offer a preview. Ask only after the report is shown.

The script validates the docname, the five titles, the target files, and the parent `{toctree}`, and writes the five page files together or none at all. It prints one JSON object. On failure it prints `{ "error": "..." }` and exits with code 1; show the error text to the user, keep the temporary folder, report its path so the plan can be inspected, and stop. Do not work around a rejected docname or title by editing files by hand.

## Title translation

The supplied title is the English source, trimmed and used verbatim for `en`. Translate it into the other four before writing the plan:

- Write Japanese in the `です・ます` style the Help uses, and Korean in the formal polite register (`-합니다` / `-하십시오`).
- Write `zh-cn` in Simplified characters and `zh-tw` in Traditional characters as two independent translations, never one converted from the other.
- Keep product names such as EmEditor, EmEditor Professional, EmEditor Free, Microsoft Store, Windows, and CSV in English.
- Reuse established terminology by searching `src/content/help/<language>/` and `src/i18n/<language>.toml` before inventing a term. `.claude/skills/localization/references/page-rules.md` lists the known terms and the register rules.
- Do not add quotation marks, a trailing period, or words the English title does not carry.
- Help pages have no frontmatter and no title-length limit, but keep the translated title as short as the English title allows.

## What it writes

One file per language at `src/content/help/<language>/<docname>.md`, creating the folders as needed:

```markdown
# <translated title>
```

Nothing else. The file has no frontmatter and no body content after the H1, and it uses the CRLF line endings `.gitattributes` requires. Do not add a `title`, `description`, `date`, `thumbnail`, `slug`, or `order` field: this site reads none of them.

The new page has no URL of its own in frontmatter; the docname is the URL. A leaf page such as `cmd/bookmarks/new_cmd` is served at `/en/cmd/bookmarks/new_cmd`, and a section page such as `cmd/bookmarks/new_section/index` is served at `/en/cmd/bookmarks/new_section/`.

## Navigation

The sidebar is built from `{toctree}` blocks in the Markdown, not from folders. The script appends the new docname, written relative to the parent section, to the last `{toctree}` block of the parent section's `index.md` in every language:

- A page under `cmd/bookmarks/` is listed in `cmd/bookmarks/index.md` as `new_cmd`.
- A section page `cmd/bookmarks/new_section/index` is listed in `cmd/bookmarks/index.md` as `new_section/index`.
- A top-level page is listed in the language's home `index.md`.

The script does not add a row to a section index's visible table of contents; that table is content, not navigation. Add a row only when the user asks for one.

When the parent folder has no `index.md`, or that index has no `{toctree}`, the script still writes the pages and reports a warning. The page is built and reachable from links, but it has no sidebar position until someone adds a `{toctree}` entry to a section index. Show the warning rather than inventing a parent section.

## When not to use it

- Updating, renaming, or deleting an existing page; `edit-page` covers an edit.
- Translating or syncing a page; the `localization` skill owns that.
- Changing a URL, which needs link, `{toctree}`, sitemap, and legacy redirect work (`scripts/build-redirects.ts`).
- Creating a non-Help route such as `/en/search/` or a hand-authored page under `src/pages/`.
- Editing `src/i18n` TOML, `.astro` components, or the homepage.
- Adding the page's images; `edit-page` covers that.
- Writing body content or choosing where to insert the page in the sidebar order. The closing offer hands the browser view to the `preview` skill.
- Committing or opening a pull request.

## Report

Report a table with the five languages, their files, and their served URLs, which the script prints in `pages`. Then report the navigation result per language from `navigation`: the index file and the entry the script inserted, or the reason it did not.

Show any `warnings` to the user. A warning means the parent folder has no section page or its index has no `{toctree}`, so the new page will not appear in the sidebar until one is added; the new page itself is correct and does not need to be moved.

Finally report the `bun run check:markdown` outcome, and remind the user that `bun run build` should be run after the new files are committed so the sitemap can read their Git dates.

## Offer a preview

After the report, ask once whether to open the new page. Name the English page in the question, such as "The new page is at `/en/cmd/bookmarks/new_cmd`. Do you want me to open it in your browser?", and say that naming another language opens that language's page instead. Naming the page matters: a yes to this question is the confirmation the `preview` skill requires, so do not ask for a second one. When the user already asked for a preview in the original request, that request is the confirmation and names the page, so preview after the report without asking again.

On a yes, use the `preview` skill with the page file from the run's report, by default the `en` entry's `file`, such as `src/content/help/en/cmd/bookmarks/new_cmd.md`. When the user named another language, pass that language's `file` instead. Pass the file rather than a URL so a section page resolves to its trailing-slash address. Report the URL the preview opened.

The preview runs on the dev server, which renders the new files before they are committed; `bun run build` still has to wait for the commit as described in step 4. Do not start or stop a dev server yourself. When the user declines, or no user is available to answer, finish with the report and open nothing.

Do not offer a preview after `--dry-run`, after a script failure, or while `bun run check:markdown` is failing. When the script warned that the parent section has no `{toctree}`, the preview still works and shows the new page without a sidebar entry, which makes the warning visible.

A preview that cannot open is reported as an error, but the five pages remain valid: do not retry, do not fall back to `playwright-check`, and do not report the run as failed.
