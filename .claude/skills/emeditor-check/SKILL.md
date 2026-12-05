---
name: emeditor-check
description: Check whether an EmEditor Help Markdown page still describes the actual editor UI and behavior, using the local EmEditor source checkout. Use this skill whenever the user asks to fact-check, verify, audit, or double-check a Help page's claims about the editor, even when they only say "is this page still accurate?". Read-only: it never launches EmEditor, modifies the page, or builds or tests. It is not for Markdown structure, links, localization, or migration fidelity.
---

# EmEditor check

Verify that the EmEditor facts in one Help page match the current EmEditor source and UI resources. This is an optional accuracy pass beside the Markdown, link, build, and localization checks: it answers "is this still true about EmEditor?", not "is this valid Markdown?".

It is strictly read-only. It reads the page and the local EmEditor checkout, prints a validation report, and stops. It never edits the page or the checkout, never launches EmEditor, and never builds, tests, lints, or starts the dev server.

## Inputs

| Input | Meaning |
| --- | --- |
| `page` | The Help page to check: a URL such as `https://help.emeditor.com/ja/cmd/file/file_new` or `/cmd/file/file_new`, a repo path under `src/content/help/`, or a docname such as `cmd/file/file_new`. |
| `editor-repo` | Optional. The EmEditor checkout root. Use it only when the user supplies it; otherwise follow step 2. |

The page is required. Check one page per run, because the report names one file. When the user gives several pages or a folder, run the skill once per page and keep the reports separate.

The Help content lives under `src/content/help/<lang>/`, and the site languages are `en`, `ja`, `ko`, `zh-cn`, and `zh-tw`. Each page is served under its language prefix on `https://help.emeditor.com/`, so a URL without a prefix names the English page. A section page URL ends with `/` and resolves to its `index.md`; a leaf page has no trailing slash.

## 1. Resolve the page

Run the localization helper from the repository root:

```sh
bun .claude/skills/localization/scripts/localize.ts variants <page-path|docname|url>
```

It prints one JSON object with the `docname`, the English source path and last commit, and the `variants` keyed by language. Each variant has `found`, `path`, `url`, and `lastCommit`; a language with no page reports only `found: false`. On a bad input it prints `{"error": "..."}` and exits 1, so stop and show the message.

Take the language from a URL prefix such as `/ja/...`, from the first folder under `src/content/help/` for a repo path, and default to `en` when neither names one; read `variants[<language>].path`.

Stop and say the page has no file in that language when `variants[<language>].found` is false. Do not pick a page in another language as a substitute.

Read the whole file. Help pages have no frontmatter; the first level-1 heading supplies the title used in the report. The first folder under `src/content/help/` is the page language; it selects the resource folder in step 4.

## 2. Resolve the EmEditor checkout

The skill needs the EmEditor source tree on this machine. Resolve it in this order:

1. The `editor-repo` input.
2. The project memory note `emeditor-repo-path` in the memory directory the system prompt names.
3. Ask the user for the path.

Do not scan the disk for a checkout. A guessed path wastes the whole run and may answer from the wrong version.

Validate a candidate before using it:

```powershell
Test-Path "$repo\resource-files\emedloce\emedloce.rc"
Test-Path "$repo\plugin.h"
```

Both must be true. The checkout is the folder that holds `resource-files`, `plugin.h`, and the editor sources; its git root is usually the parent folder, and `resource-files` is a separate submodule repository inside it.

When the user supplies a path that passes validation, store it so the next run does not ask again. Write `emeditor-repo-path.md` in the project memory directory:

```markdown
---
name: emeditor-repo-path
description: Local EmEditor source checkout used by the emeditor-check skill
metadata:
  type: reference
---

The EmEditor checkout is `<path>`. The git root is its parent, and `resource-files` is a submodule inside the checkout. Validate with `Test-Path "$path\resource-files\emedloce\emedloce.rc"` and `Test-Path "$path\plugin.h"`.
```

Add one pointer line to `MEMORY.md`:

```markdown
- [EmEditor checkout](emeditor-repo-path.md) — local source tree used by emeditor-check
```

Leave an existing note alone when it already holds the validated path; update it only when the checkout moved.

Record both revisions for the report:

```powershell
git -C "<repo>" rev-parse --short HEAD
git -C "<repo>\resource-files" rev-parse --short HEAD
```

The second command fails when the submodule is not initialized. Ask the user to run `git submodule update --init`; do not run it yourself, because it writes into the checkout.

## 3. Extract claims

Work in two passes. In the first pass, list the claims without reading the EmEditor checkout, so the list is not shaped by what happens to be easy to find. In the second pass, gather evidence.

A claim is a statement a reader could act on or repeat. The useful kinds:

| Kind | Examples | Where the evidence lives |
| --- | --- | --- |
| UI label | **Filter Bar**, **Abort**, **Refresh**, **Select All** | String table, menu, or dialog template in `resource-files` |
| Menu path | Tools \| Properties for Current Configuration | `MENU` blocks and their `POPUP` nesting |
| Command name | **Add Next Occurrence**, **Select All Occurrences** | Command ID in `plugin.h` plus the label line in the string table |
| Keyboard shortcut | Ctrl+R, Ctrl+Shift+A, Shift+F8 | `IDR_MAIN_ACCEL` accelerator table |
| Option name or default | **Match Case**, **Use Escape Sequence** | Dialog template plus the default configuration headers |
| Behavior | F8 starts and ends a multiple selection | Source code, and tests when they exist |
| Limit or quantity | maximum columns, maximum file size | Constants in headers or source |
| Version or availability | "since version 20.1", "in EmEditor Professional" | Git tags and history |

Split a sentence into atomic claims: one label, one shortcut, one path, or one behavior per claim. A sentence that names three commands produces three claims.

A command page whose "How to Run" section lists the menu path, shortcut, toolbar, status bar, and plug-in command ID is mostly claims of this kind, so list each line separately.

Two structural details of these pages do not carry claims by themselves:

- A fenced `{toctree}` block is navigation, not prose. Its targets are checked by the site's link and structure checks, not by this skill.
- A fenced `{include}` block pulls in another file, often a plain text file. Check the included file's content where the claim actually lives and cite that file in the report.

Substitution tokens such as `{{version}}`, `{{pro}}`, and `{{profree}}` are filled at build time from the site's own configuration, so they are not claims about the editor. Skip them; the build owns their values.

Skip claims that cannot be settled from this checkout:

- Marketing superlatives, awards, testimonials, and competitor comparisons.
- Prices, licensing terms, and plan names. Those live on the product site and the pricing service, not in Help.
- The contents of screenshots.
- Pages and tables on external sites, including the old Help sites and emeditor.com pages outside this Help corpus.
- The UI and behavior of a companion app that does not live in this checkout, such as the Chat with AI web app.
- Prose style, wording preferences, and translation quality.
- Statements about the old Help sites or the migration itself.

A skipped claim is not part of the checked count and never appears in the findings table. Name the skipped categories in the closing `Not checked` line instead.

A historical claim names a past release, such as "EmEditor Professional 7 is compatible with Windows Vista SP1". Check it against that release, not HEAD, using the tag recipe in step 4. When the evidence for that release is unavailable, report it as Unverifiable rather than checking it against the current code.

## 4. Gather evidence

Map the page language to its resource folder:

| Page language | Resource folder | `find-resource.ps1` alias |
| --- | --- | --- |
| `en` | `emedloce` (en-US), and `emedloceng` for en-GB wording | `en-US`, `en-GB` |
| `ja` | `emedlocj` | `ja` |
| `ko` | `emedlockr` | `ko` |
| `zh-cn` | `emedloczhs` | `zh-CN` |
| `zh-tw` | `emedlocct` | `zh-TW` |

A non-English page is checked against its own language folder. An English label is not evidence that the Japanese page is right, and a missing translation is a gap, not a contradiction with the source.

Prefer the read-only resource finder that ships with the EmEditor checkout:

```powershell
$finder = "<repo>\.claude\skills\resource-finder\scripts\find-resource.ps1"
& $finder -Text "<UI text>" -Language <alias> -Json
& $finder -Id <ID_...> -Language <alias> -Json
```

It reads only the resource files and reports the container, the role, the resource ID, and the matching text. `-Verify` lists a missing translation; `-AllSources` includes plugin and source hits. When the script is absent, search with Grep and Read instead of writing a new parser.

Evidence map:

| Question | Look at |
| --- | --- |
| Does this label exist, and where? | `resource-files/<lang>/<lang>.rc` `STRINGTABLE`, `DIALOG`, and `MENU` blocks |
| Which menu path holds it? | The `MENU` block and its nested `POPUP` entries |
| Is this command ID still used? | `plugin.h` `EEID_*` and `resource-files/<lang>/resource.h` |
| Is this shortcut correct? | `IDR_MAIN_ACCEL` `ACCELERATORS` in the `.rc` |
| Is this the default? | `defcfg.h`, `defconfig.h`, `defcolor.h`, and `common.h` |
| Does the editor really behave this way? | `core/*.h` and `core/*.cpp`, especially the view and document classes, plus the unit tests |
| When did this change? | Git tags, `git show`, and `git log -S` |

History commands:

```powershell
git -C "<repo>" tag --sort=-creatordate | Select-Object -First 10
git -C "<repo>" ls-tree <tag> resource-files
git -C "<repo>\resource-files" show <sha>:emedloce/emedloce.rc
git -C "<repo>\resource-files" log -S "<old text>" -- emedloce/emedloce.rc
```

The `ls-tree` command prints the submodule commit recorded at that tag; use it with the next command to read the resources as they were. The resource-files history is short, so `git log -S` may find nothing. Without a hit, the claim cannot be called stale.

Normalize text before deciding that two strings differ:

- Ignore `&` accelerator markers and compare the remaining characters.
- Treat `...` and `…` as the same.
- A command string stores a description and a label separated by `\n`; compare the label line, not the whole string.
- A case-only difference is a real mismatch, but a low-severity one; report it rather than silently accepting it.
- A container proves which dialog or menu a control belongs to; the same control ID can appear in more than one template.
- Resource text can be assembled in code. When a string is absent from the resources, search the source for a literal before calling it wrong.
- Plugin resources under `resource-files\PlugIns\` are not covered by the default resource finder; search them separately when a plugin claim is in scope.

## 5. Assign a verdict

| Verdict | Meaning |
| --- | --- |
| **Confirmed** | The exact label, shortcut, constant, or code path exists and matches the article. |
| **Contradicted** | The article names X, and the source names Y in the same context. |
| **Stale** | The source used to say X and now says Y, and history proves the change. |
| **Unverifiable** | No static evidence settles the claim: screenshot-only, runtime-computed, or external. |

Assign a severity to every verdict except Confirmed:

| Severity | Meaning |
| --- | --- |
| `High` | Following the sentence does the wrong thing: wrong shortcut, menu path, dialog, or default. |
| `Medium` | The feature exists, but the article names a different or older label. |
| `Low` | Case or punctuation, one word choice, or a behavior that static files cannot settle. |

Rules that keep the verdicts honest:

- Stale requires positive history evidence. Without a hit from `git log -S` or a tag comparison, use Contradicted.
- A missing translation is Contradicted with severity Low, and the note says the reader falls back to English.
- When a menu entry and a string table disagree, cite both and lower the severity, because the UI itself is inconsistent.
- "Not found" is not "wrong". Search the source for a runtime-built string first; if it stays unexplained, use Unverifiable.
- An article that describes a feature without its edition restriction is still correct about the feature. Do not invent a contradiction from an omission.
- The report never recommends rewriting the page. The source value in Evidence is the correction.

## 6. Report

Print the report in this exact order. Use these templates.

### Header

```text
emeditor-check — Multiple Selection Editing
page       src/content/help/en/features/multiple_selection_editing.md
language   en → resource-files/emedloce
revisions  editor <short sha> · resources <short sha>
claims     6 checked: 4 confirmed · 1 contradicted · 1 unverifiable
```

Omit a verdict count that is zero. The counts must equal the number of rows in the two tables below. Skipped claims are not counted.

### Findings table

Every claim with a Contradicted, Stale, or Unverifiable verdict goes here, sorted by severity (High, Medium, Low) and then by location.

| Severity | File:line | Claim | Evidence | Note |
| --- | --- | --- | --- | --- |
| Medium | `multiple_selection_editing.md:7` | "Find All button" in the Find dialog | `resource-files/emedloce/emedloce.rc` `IDD_FIND` → `PUSHBUTTON "Select &All", IDC_FIND_ALL` | Contradicted — the dialog labels the button Select All |
| Low | `multiple_selection_editing.md:5` | "Pressing the BACKSPACE key removes the last character in each selection" | — | Unverifiable — no static assertion to quote; tracing the multi-selection edit path would settle it |

Column rules:

| Column | Rule |
| --- | --- |
| `Severity` | `High`, `Medium`, or `Low`. |
| `File:line` | The page file relative to its own folder, such as `file_new.md:18`. Repeat the file name for several occurrences, such as `multiple_selection_editing.md:3, multiple_selection_editing.md:11`. When the claim lives in an `{include}`d file, name that file instead. |
| `Claim` | The article text in quotation marks, with Markdown emphasis stripped, on one line, about 70 characters at most, and `…` when trimmed. |
| `Evidence` | Repository-relative path plus the resource ID or symbol, then `→` and the source value. `—` when nothing can be cited. Never cite a line number in the EmEditor checkout, because those lines drift. |
| `Note` | Begins with the verdict word and an em dash, then the caveat or the next check. |

### Confirmed table

The remaining claims, sorted by location. This table has no severity and no note.

| File:line | Claim | Evidence |
| --- | --- | --- |
| `multiple_selection_editing.md:3` | F8 starts and ends multiple selections | `resource-files/emedloce/emedloce.rc` `IDR_MAIN_ACCEL`: `VK_F8 → ID_SELECT_CHAR`; `core/view_core.h` `CViewCore::SelectCharCore()` |
| `multiple_selection_editing.md:3` | Ctrl+R → Add Next Occurrence | `resource-files/emedloce/emedloce.rc` `IDR_MAIN_ACCEL`: `"R", ID_ADD_NEXT_OCCURRENCE, VIRTKEY, CONTROL` |
| `multiple_selection_editing.md:3` | Ctrl+Shift+A → Select All Occurrences | `resource-files/emedloce/emedloce.rc` `IDR_MAIN_ACCEL`: `"A", ID_SELECT_ALL_OCCURRENCES, VIRTKEY, SHIFT, CONTROL` |
| `multiple_selection_editing.md:11` | Shift+F8 → Switch Starting Point and Ending Point | `resource-files/emedloce/emedloce.rc` `IDR_MAIN_ACCEL`: `VK_F8, ID_SWITCH_START_END_SELECT, VIRTKEY, SHIFT` |

### Closing lines

When the findings table has no rows, print `No contradictions found in this pass.` above the confirmed table.

End with one line naming the categories that were skipped, so the coverage stays honest without listing them as findings:

```text
Not checked: screenshots, marketing claims, external links, pricing, and facts that live in another repository or product.
```

## 7. Guardrails

- Read-only in both repositories. The allowed tools are `Read`, `Grep`, `Glob`, git read commands (`log`, `show`, `diff`, `status`, `tag`, `blame`, `ls-files`), the read-only `find-resource.ps1`, and the read-only `localize.ts` from the localization skill.
- Never edit, create, or delete a file in this Help repository or the EmEditor checkout. The report only states what the source says; turning that into a page change is a separate task for the user to ask for.
- Never launch EmEditor: no `EmEditor.exe`, no `/sp` or `/mf`, no macros, no dialog or sync helpers.
- Never build, test, lint, or install in either repository: no `msbuild`, `cmake`, `cargo`, `go build`, unit tests, `bun run build`, `bun run check:*`, `bun run test`, or the dialog, sync, and workspace test suites.
- Never start or stop the site's dev server. This skill does not render pages; the `playwright-check` skill covers that.
- Never run `git checkout`, `switch`, `reset`, `clean`, `stash`, `apply`, `restore`, or `commit` in the EmEditor checkout. Read old versions with `git show`.
- Never redirect command output into the EmEditor checkout. Write a log to `$env:TEMP` when one is needed.
- If static evidence is insufficient, report Unverifiable instead of trying to reproduce the behavior by running the editor.

## When not to use it

- Checking Markdown structure, links, alt text, or whether the build passes; `bun run check:markdown`, `bun run check:alt-text`, and `bun run build` cover that.
- Translating or syncing a page; the `localization` skill owns that.
- How the rendered site looks or behaves; the `playwright-check` skill owns that.
- Reproducing a bug or observing the live UI; this skill never runs EmEditor.
- Checking prose style and translation quality; this skill skips them.
- Verifying prices, licenses, awards, competitor claims, or facts that live in another repository or product; the skill skips them and names only their categories in the closing `Not checked` line.
