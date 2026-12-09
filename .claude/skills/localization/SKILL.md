---
name: localization
description: Localize EmEditor Help Markdown pages under src/content/help and the UI string catalogs in src/i18n into Japanese, Korean, Simplified Chinese, and Traditional Chinese. Use this skill whenever the user wants to create, update, or delete a Help page in the other languages, translate or sync a page, change a src/i18n string table, or confirm every language carries the same change, including when they say only "localize this page" or "translate this".
---

# Localization

Turn an English Help page into its Japanese, Korean, Simplified Chinese, and Traditional Chinese counterparts, carry a specific edit from English into the languages that already have the page, or apply the same change to a `src/i18n` string catalog in all five languages, then verify the result and confirm that every language carries the same change.

English is always the source. A non-English page named by the user is resolved to its English counterpart; when there is none, stop and say so. The workflow never edits the English page in a page run, never commits, never runs the old documentation sites, and never runs a full build.

## 1. Resolve the input

Accept one of these:

- A Markdown page path under `src/content/help/<lang>/`, repo-relative or absolute, such as `src/content/help/en/cmd/file/file_new.md`.
- A docname, such as `cmd/file/file_new`, `cmd/index`, or `index`.
- A Help URL on `help.emeditor.com`, such as `https://help.emeditor.com/ja/cmd/file/file_new` or `/cmd/file/file_new/`. The origin and the language prefix are stripped, so `/ja/cmd/file/file_new` and `/cmd/file/file_new` name the same page, and the run still translates from the English source.
- A TOML path under `src/i18n/`, such as `src/i18n/ja.toml`.

If the input is none of these, print the accepted forms and stop. A page run never edits TOML, and a TOML run never edits pages; a request that needs both becomes two consecutive runs.

## 2. Decide the operation

Run the helper from the repository root:

```sh
bun .claude/skills/localization/scripts/localize.ts variants <page-path|docname|url>
```

It prints the docname, the English source path with its last commit, and for each site language whether a variant exists, its path, and when it was last committed. A variant is the file with the same docname under another language, so `src/content/help/ja/cmd/file/file_new.md` is the Japanese variant of `src/content/help/en/cmd/file/file_new.md`.

Stop and report the expected path when the script finds no English source. Do not translate from a non-English page into the others.

A language reported as `found: false` has no variant at that docname. Before creating one, check whether the translation exists under a different docname, such as an older or shorter path. When it does, show both paths and let the user decide whether to move it or to leave it where it is.

Then pick the operation from the user's wording and the variants that exist:

- A variant is missing: **add** it.
- A variant exists and its `lastCommit` is older than `sourceLastCommit`, or the user asks for the page to be synced, or reading the two files shows a passage the variant lacks: **update in place**, changing only the passages that are new or different.
- The user names one change to the English page, such as a recent commit, a paragraph they added, or a sentence they reworded: **edit**, which carries that change into the existing variants and leaves the rest of each file alone. Step 4 covers it.
- A variant exists and nothing meaningful changed: **unchanged**; write nothing and say so.
- The user says delete, remove, or retire: **delete**, after the confirmation in step 3.

An edit and an update in place differ in scope, not in faithfulness: both must reproduce English exactly, but only the update touches passages the user did not mention. The migrated Help corpus is not perfectly parallel, so read the existing files rather than trusting the commit dates or the structure counts alone.

When the wording is ambiguous and a variant already exists, read the existing file before deciding. A user who names a change wants that change carried; a user who asks for the page to be synced wants the whole page brought up to date.

## 3. Read the source and the existing variants

Read the English page in full. Read every existing variant that the run will touch. For a deletion, list the pages that link to the docname first, then every file that would be removed, and wait for the user to confirm before removing anything:

```sh
bun .claude/skills/localization/scripts/localize.ts links <page-path|docname|url>
```

It prints one entry per page whose body links to the target, each naming its language and the exact link text, so the confirmation names the pages that would be left pointing at a missing page.

For a TOML run, read the English catalog and its four companions. The catalogs are `src/i18n/en.toml`, `src/i18n/ja.toml`, `src/i18n/ko.toml`, `src/i18n/zh-cn.toml`, and `src/i18n/zh-tw.toml`; `src/i18n/shared.toml` is not keyed by page language and is not translated.

Read `.claude/skills/localization/references/page-rules.md` before writing anything. It carries the page, directive, and TOML rules this workflow depends on.

Terminology comes from the site, not from the translator's preferences. Before translating a recurring term, search the target language in `src/content/help/<language>/` and in `src/i18n/<language>.toml`, and reuse the established translation.

## 4. Carry a specific edit

Most runs on an existing page carry a change the user already made to the English page: an added paragraph, a reworded sentence, a corrected term. That run is an **edit**. An update in place brings the whole variant up to date with English; an edit carries one named change and leaves every other passage of the variant alone.

Find the change before translating anything. For a committed change:

```sh
git --no-pager log --oneline -5 -- <english path>
git --no-pager diff <commit>~1 <commit> -- <english path>
```

For a change still in the working tree, drop the commit: `git --no-pager diff -- <english path>`. When the user names the change in words instead, that passage is the whole change.

The diff names the changed passages. Everything else on the English page is out of scope for this run, even where the variant disagrees with it and even where the disagreement is a defect.

Apply the change to each variant that has one:

- Rewrite only the lines the changed passages occupy. An added paragraph adds one paragraph; a reworded sentence rewords that sentence; a term rename reaches the places the same rename reaches on the English page, and no further.
- Leave every other line untouched. A stale translation, an inconsistent term, or a typo in a neighbouring line is drift this run did not cause. Report it, and fix it only when the user asks for the whole page to be brought up to date.
- Edit only the languages that have a variant. A language that `variants` reports as `found: false` stays untranslated.
- Keep the change the same size as English. An edit that adds a paragraph must not also restructure the section around it, retitle the page, or reorder a list.
- Carry the change, do not improve on it. When the English edit itself looks wrong, translate what it says and mention the concern in the report instead of correcting it in the variants.
- Keep the variant's existing line breaks outside the changed lines.

After writing, confirm the footprint:

```sh
git --no-pager diff --stat
git --no-pager diff -U0
```

It must name only the variant files this run touched, and each hunk must cover only the lines the edit explains. A hunk anywhere else means the run swept the file.

A TOML edit follows the same scoping: change the keys the English change touched, in all five files, and let `bun run check:i18n` in step 8 prove the catalogs stayed parallel.

## 5. Translate or edit

Follow `references/page-rules.md` for pages and for TOML. In short:

- Translate human-readable text only: the first level-1 heading, other headings, paragraphs, list items, table cells, image alt text, and prose inside raw HTML elements.
- Help pages have no frontmatter. The first level-1 heading supplies the page title.
- Copy everything else byte-for-byte: link destinations, image source paths, fenced code blocks and their info strings, inline code, HTML tags and attributes, heading anchors such as `{#commandline-options}`, numbers, versions, units, file names, and product names.
- Keep every directive intact. A fenced `{toctree}` block keeps its options and every target; a fenced `{include}` block keeps the included path; the substitution tokens `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}` stay as written. See `references/page-rules.md`.
- Keep every image reference identical to English, such as `../../images/filenew.webp`. The build rewrites it to `/<lang>/_images/<name>`, and a localized screenshot under `public/<lang>/_images/` serves that language from the same source path. Never add a per-language image path, and never translate, crop, or re-encode an image.
- Keep the structure identical to English: heading levels and order, list nesting, table columns and rows, block quotes, and paragraph breaks.
- Keep internal links relative and identical to English, such as `../dlg/configurations/index` or `file_save`. Never add a language prefix such as `/ja/`, `/ko/`, or `/zh-tw/`.
- Translate `zh-cn` into Simplified characters and `zh-tw` into Traditional characters independently. Never convert one from the other.
- Write Korean in the formal polite register and Japanese in the `です・ます` style used across the Help. See `references/page-rules.md`.
- Mirror the English docname when adding a page: the same folders and the same file name.
- Do not hard-wrap prose in a new page: write one paragraph per line. When editing an existing page, keep its existing wrapping outside the changed lines.

Do not invent a link target, create a page a broken link points at, or rewrite links in other languages unless the user asks.

For a long page, translate one language at a time and send each variant to its verifier before starting the next. Five translations held in one context crowd the source they came from, and the parity check in step 8 still catches a paragraph lost along the way.

## 6. Verify each language

Launch one verifier subagent per changed target language, at most three at a time. Use the Agent tool with `subagent_type: "general-purpose"`.

Skip the verifier when the run writes no new human-readable text: a change that only moves or reorders link destinations, deletes a sentence, or alters code, identifiers, or punctuation needs no translation to judge. Verify every run that writes prose, however short; a single link label or sentence is where a terminology or register slip is easiest to introduce. Steps 7 and 8 still run when step 6 is skipped, and step 8 is the only gate such a run passes.

Each prompt contains only the English source path, the variant path, the language, the scope, and the path to the brief:

```text
Verify the translation in <variant path> against the English source <source path> for <language><scope>. Report defects only; do not edit any file. Follow .claude/skills/localization/references/verifier-brief.md exactly and reply with the JSON object it describes.
```

`<scope>` is empty for a full run. For an edit run it names what the run carried, for example:

```text
, for the paragraph added by commit 362b491e. Everything else in the file predates this run and is out of scope
```

Without that clause, a verifier reads the whole file as the brief tells it to and returns the older drift, along with migrated differences, as defects the run then has to discard. The structure counts still cover the whole file, because that is how a lost paragraph is caught.

Do not paste the page text or the rules into the prompt. The brief carries them, and a verifier that sees the translator's reasoning tends to agree with it. A scope clause names the change; it does not quote the page.

For a TOML run, the same brief applies with the English catalog as the source; its TOML mode section replaces the page checks.

## 7. Fix confirmed defects and re-verify

A verifier reports only defects; the parent decides. For each reported defect, open the cited line and the English counterpart and confirm the finding before editing. Discard a finding that misreads the rules, duplicates another, or would make the translation less faithful.

In an edit run, a confirmed defect outside the changed passages is drift this run did not cause. Report it and leave the line alone; the run fixes only what it carried.

Fix confirmed defects in the file. Re-check a trivial fix, such as one word or one piece of punctuation, with the same subagent through `SendMessage`. Start a fresh verifier once the fixes reach a sentence or more, because the agent that has just written them is the least independent reader of its own work. Repeat until no confirmed defect remains.

An internal link whose target does not exist in the target language is a warning, not a defect. Report it; do not create the target.

## 8. Check cross-language parity

Per-language verification compares each variant with English. This gate compares the languages with each other, because the point of the run is that the same change landed in every language.

For a page run, run the helper over every page the run touched, naming the languages this run wrote:

```sh
bun .claude/skills/localization/scripts/localize.ts compare <page-path|docname|url>... --languages ja,zh-cn
```

It fails when a written language has no variant. It reports these differences between each variant and English: heading levels, the counts of paragraphs, list items, tables, table rows, images, code fences, and external links, and the sets of code info strings, internal link destinations, image sources, substitution tokens, include targets, toctree targets, and heading anchors.

Add `--strict` when the run created a variant or brought a page fully up to date; then any reported divergence fails. Omit it for an edit run, where a mismatch outside the changed passage is drift the run did not cause. The migrated translations were not kept in sync with English, so a lenient run reports drift without failing.

Fix every divergence the change caused, then run it again. A page this run added in one language must exist in every language the run writes; a page this run deleted from one language must be deleted from all of them.

The `unwritten` list holds the languages this run did not write. A missing variant or a divergence there is older drift in a migrated translation, such as a section the site never translated, or a language that has not been translated yet. Report it with the docname and the field, and fix it only when the user asks for the whole page to be brought up to date. A run that updates one language does not silently rewrite the others.

A migrated translation can carry a localized screenshot, so its image file differs from English by design; the Markdown source path is the same, so it does not appear as a divergence. Do not change either side to make the image files match.

For a TOML run, run:

```sh
bun run check:i18n
```

It fails when a key is missing or extra in any of the five catalogs, when a value is not a string, or when a placeholder token differs from English. It is the gate: every key or table the run changes in one language must be handled the same way in the other four. The working tree diff shows the five files stayed parallel; `check:i18n` proves the key sets and placeholders agree.

## 9. Run the tests and the checks

```sh
bun run test
bun run check:i18n
bun run check:markdown
bun run check:alt-text
bun --bun run lint:fix
```

Fix failures the change caused. Report a failure that predates the run without changing it. Do not run `bun run build`; `check:all`, `check:output`, `check:served-urls`, and `check:links` need a built `dist/web` and are out of scope.

A missing or extra TOML key fails both the build and `bun run test`, because `src/i18n/validate.ts` lists every expected key. Removing a key or table is safe only after the dotted path appears nowhere in `src/`, including `src/i18n/types.ts` and `src/i18n/validate.ts`. Adding a key means editing those two files as well as the five catalogs, and that schema change belongs to the user's request; report it rather than making it silently.

`check:markdown` and `check:alt-text` read the Markdown sources, so they run without a build. They scan every language, so a reported problem in a file this run did not touch predates it.

## 10. Report

Report, in this order:

1. One line naming the operation and the files created, updated, deleted, or left unchanged. In an edit run, name the English change it carried.
2. A table of the result, one row per language, with the file path and what changed.
3. The defects the verifiers reported and what was done with each: fixed, or discarded with the reason. Drift outside the change goes here too, reported and not fixed. When step 6 was skipped, say so and give the reason.
4. The cross-language parity result, any language the run did not write and the drift it still carries, and any warnings such as an internal link with no target in that language.
5. The `bun run test`, `bun run check:i18n`, `bun run check:markdown`, `bun run check:alt-text`, and `bun --bun run lint:fix` outcome.

State plainly when the run wrote nothing because everything was current. The working tree holds the changes; do not commit, push, or open a pull request.
