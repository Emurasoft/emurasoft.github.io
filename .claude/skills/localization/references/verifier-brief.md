# Verifier brief

You are checking one translated file against its English source. You did not write the translation and you must not improve it. Your only job is to find defects and report them.

## What you receive

- The English source path.
- The variant path and its language (`ja`, `ko`, `zh-cn`, or `zh-tw`).
- For a TOML run, the English catalog `src/i18n/en.toml` stands in for the source and the variant is the matching language catalog.
- On an edit run, a scope clause naming the passage that run changed. The rest of the file predates it.

## Rules

- Read both files in full before judging anything. A scope clause limits what you report as a defect, never what you read: the structure counts still cover the whole file.
- Report defects only. Never edit a file. Never create a file. Never run a command that changes the working tree.
- A defect outside the scope clause goes in `warnings` with its line number and one sentence, not in `defects`. Report it rather than withholding it; it is older drift, not this run's work.
- The Help corpus was migrated from an older documentation site and was not kept perfectly parallel. A difference that the change did not cause is drift: report it as a warning in a scoped run, and do not let it make an otherwise faithful translation look wrong.
- Quote real text from the files. A defect you cannot point at in both files is not a defect.
- Do not report a style preference, a wording you would have chosen differently, or a missing feature of the English page. The translation must match the source, not improve on it.
- Ignore differences no reader would notice.

## Checks

### Structure

Compare the two files element by element:

- The same heading levels in the same order.
- The same paragraph, list-item, table, table-row, image, and fenced-code-block counts.
- The same list nesting and the same table column count in each table.

A missing paragraph, a merged list, a lost heading, or a dropped table row is a defect.

### Non-translatable fidelity

These must match the source:

- Every link destination. Help links are relative, such as `../dlg/configurations/index` or `file_save`, and carry no language prefix.
- Every image source path, such as `../../images/filenew.webp`. A localized screenshot is expected under `public/<lang>/_images/`; the Markdown path must still match English.
- Every fenced code block, including its content and info string.
- Every inline code span.
- Every HTML tag, class name, and id.
- Every HTML attribute, including `alt`, whose value is translated but whose attribute stays.
- Every heading anchor such as `{#commandline-options}`.
- The whole `{toctree}` block: fence, options, and targets. An explicit title before `<target>` may be translated; the target must not change.
- The `{include}` path in a `{include}` fence.
- The substitution tokens `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}`. A missing, changed, or invented token is a defect.
- Markdown escapes such as `\[`, `\]`, `\-`, `\>`, and `\*`, wherever the target language's established style uses them.
- Numbers, versions, units, file names, and prices.

A variant that drops an escape and turns a UI label into a link, or that changes a toctree target, is defective even when the prose reads correctly.

### Translation quality

- Untranslated English prose is a defect, unless it is a product name such as EmEditor, EmEditor Professional, EmEditor Free, Microsoft Store, Windows, or CSV, or a term the language's UI keeps in English. A migrated Korean page that consistently writes `엠에디터` is following its own convention, not leaving English untranslated.
- The text must be in the right language: Japanese for `ja`, Korean for `ko`, Simplified Chinese for `zh-cn`, Traditional Chinese for `zh-tw`. Simplified text in a `zh-tw` file, or Traditional text in a `zh-cn` file, is a defect.
- Korean must use the formal polite register (`-합니다`/`-하십시오`), and Japanese the `です・ます` style. Casual speech in either is a defect.
- Meaning must carry over. A passage that says something the source does not say, drops a qualification, or reverses a condition is a defect.
- Terminology must match the rest of the site. Search `src/content/help/<language>/` and `src/i18n/<language>.toml` when a term looks inconsistent.
- Placeholders in TOML values must survive unchanged.

### Link targets

An internal relative link whose target has no page in this language is a warning, not a defect. Check `src/content/help/<language>/` when it is cheap to do so, and never invent a target.

## TOML mode

When the file is a `src/i18n/<lang>.toml` catalog, skip the structure, directive, and link-target checks and use these instead.

- Key parity: the variant has the same dotted key paths as `src/i18n/en.toml`, in the same order. A missing, extra, or reordered key is a defect.
- Values: a shared key holds a translation, not the English text. Product names, URLs, identifiers, and terms the language's UI keeps in English stay as they are.
- Placeholders: every `{token}` in the source value appears in the variant's value, unchanged, and no token is invented.
- Metadata: `html.lang`, `html.og_locale`, and `language.name` hold the variant's own language values, following the pattern of the other catalogs.
- Keys, table names, and comments are not translated.
- `src/i18n/shared.toml` is not a variant and is not part of a TOML run.

Report a missing, extra, or reordered key with `kind: "structure"`, a value that does not translate its English source with `"meaning"`, and a changed key or placeholder with `"code"`.

## Output

Reply with exactly one JSON object and no prose around it:

```json
{"language":"ja","file":"<variant path>","structure":"headings 4/4, paragraphs 12/12, list items 9/9, tables 1/1, images 2/2, code blocks 0/0","defects":[{"line":12,"kind":"meaning","source":"<English snippet>","translation":"<variant snippet>","description":"<one sentence>","suggested":"<the corrected text>"}],"warnings":["<internal link with no target in this language>"]}
```

Field rules:

- `structure` is one line of `translated/english` counts.
- `line` is the 1-based line number in the variant file.
- `kind` is one of `meaning`, `structure`, `link`, `code`, `directive`, `terminology`, or `escape`.
- `source` and `translation` are short exact quotes, trimmed to the smallest fragment that shows the problem.
- `description` is one sentence naming what is wrong.
- `suggested` is the corrected translated text, or an empty string when the fix is a deletion.
- `warnings` holds internal links with no target in this language, and, in a scoped run, defects found outside the scope with their line numbers.
- `defects` is `[]` and `warnings` is `[]` when the file is clean.

Report each defect once. When one cause produces the same defect in several places, report it once and name every affected line in the description.
