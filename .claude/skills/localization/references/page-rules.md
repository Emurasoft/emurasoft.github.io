# Page and TOML translation rules

Read this before translating. It covers what changes, what must stay byte-for-byte identical, and the checks that make a variant count as correct.

## Page files

A page is `src/content/help/<lang>/<docname>.md`. The docname is the path below the language folder without the `.md` suffix, so `src/content/help/en/cmd/file/file_new.md` has the docname `cmd/file/file_new`, and `src/content/help/en/index.md` has the docname `index`.

- Help Markdown has no frontmatter. The first level-1 heading is the page title, and it is translated like any other heading.
- `src/content/help/**/*.md` is checked out with CRLF line endings by `.gitattributes`. Preserve the file's line endings and its final newline.
- Do not hard-wrap a new page's prose: write one paragraph per line. When editing a migrated page, keep its existing line breaks outside the lines the change touches.
- `bun run check:markdown` enforces a final newline, no trailing spaces, no run of blank lines, no leading tabs, no invisible spaces such as U+00A0 or U+3000, no `.md` suffix on inline link destinations, and a consistent cell count in every table.

## Page body

Translate:

- Headings, paragraphs, list items, and table cell text.
- Image alt text, including the `alt` of a raw `<img>` element.
- Any prose inside raw HTML elements. A `<style>` element holds CSS, not prose, and stays as written.

Copy verbatim:

- Link destinations and image source paths. A link such as `../dlg/configurations/index`, `file_save`, or `../../glossary/index` stays identical; only its link text translates.
- An image reference such as `../../images/filenew.webp` stays identical. The build rewrites it to `/<lang>/_images/filenew.webp`.
- Fenced code blocks, their content, and their info strings, and inline code.
- HTML tags, class names, and ids.
- Every HTML attribute except the value of `alt`, which is translated.
- Heading anchors such as `{#commandline-options}`.
- Every directive, described below.
- Every substitution token: `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, `{{win}}`.
- Markdown escapes such as `\[`, `\]`, `\-`, `\>`, `\*`, and `\\`.
- Numbers, versions, units, file names, and prices.
- Product names: EmEditor, EmEditor Professional, EmEditor Free, Microsoft Store, Windows, CSV, and similar.

## Directives and substitutions

The Help Markdown uses a small set of Sphinx-style constructs. Each one has a fixed shape, and the translator edits only the prose around it.

| Construct | Rule |
| --- | --- |
| ```` ```{toctree} ```` block | Keep the fence, its options such as `:maxdepth:` and `:hidden:`, and every target byte-for-byte. A target may end in `.md`; keep it. An explicit title before `<target>` may be translated, but the target inside the angle brackets must not change. |
| ```` ```{include} <path> ```` block | Keep the fence and the included path byte-for-byte. The included file is resolved relative to the page and is not translated in a page run. |
| `{{version}}` | Keep unchanged. It renders the current version from the `version` file. |
| `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}` | Keep unchanged. They render a superscript label whose tooltip comes from `src/i18n/<lang>.toml`. |
| `{#anchor}` at the end of a heading | Keep byte-for-byte. Translating it breaks inbound anchors. |

An unknown `{{token}}` fails the build, so never invent one.

## Escapes and UI labels

The migrated pages escape square brackets so Markdown does not read a UI label as a link: `\[名前を付けて保存\]`. Keep the escape style the target language already uses; do not convert it to bold, and do not remove the backslashes. Japanese pages generally use `\[...\]`, while Korean and Simplified and Traditional Chinese pages often use bold `**...**`. Follow the neighbouring pages in the same language rather than imposing one style.

Do not change emphasis structure otherwise: keep bold where English has bold, inline code where English has inline code, and links where English has links.

## Images

- Keep the relative source identical to English, such as `../../images/filenew.webp`.
- The build rewrites a relative image to `/<lang>/_images/<name>`. A localized screenshot with the same file name under `public/<lang>/_images/` therefore serves that language from the same Markdown source. Never point a page at another language's screenshot.
- Never add a per-language Markdown path, never copy, crop, or re-encode an image, and never translate a file name.
- Give every Markdown image meaningful alt text in the target language. The one exception is a decorative icon immediately before its command link, such as `![](../../images/filenew.webp)[New Text](../file_new)`: leave that alt empty so a screen reader does not announce the command twice. `bun run check:alt-text` enforces this.
- A Markdown link to an image file, such as `[screenshot](../images/example.png)`, is an asset link. Keep its destination unchanged.

## Links

- Internal links are relative to the page and identical to English. Keep `../dlg/configurations/index`, `file_save`, and `../../glossary/index` as written.
- Never prefix a link with a language segment such as `/ja/`, `/ko/`, or `/zh-tw/`.
- A page may link to a target the language has not translated. That is a warning to report, not a defect to fix, and never a reason to create or translate the target.
- External links keep the English destination.

## Language and terminology

Write `zh-cn` in Simplified characters and `zh-tw` in Traditional characters. They are two translations, never one converted from the other; the vocabulary differs even when the characters would convert cleanly.

Write Korean in the formal polite register throughout (`-합니다` and `-하십시오`), and Japanese in the `です・ます` style the Help already uses. Keep product names in English, except that a migrated Korean page that already writes `엠에디터` may keep that spelling throughout the page for consistency. Use the EmEditor UI wording of the target language for interface terms.

Consistency with the rest of the site matters more than any single translation choice. Before translating a recurring term, search for it in `src/content/help/<language>/` and in `src/i18n/<language>.toml`, and reuse what the site already says.

Established examples:

| English | ja | ko | zh-cn | zh-tw |
| --- | --- | --- | --- | --- |
| workspace | ワークスペース | 작업 공간 | 工作区 | 工作空間 |
| macro | マクロ | 매크로 | 宏 | 巨集 |
| dialog box | ダイアログ ボックス | 대화 상자 | 对话框 | 對話方塊 |
| toolbar | ツール バー | 도구 모음 | 工具栏 | 工具列 |
| plug-in | プラグイン | 플러그인 | 插件 | 外掛程式 |
| command | コマンド | 명령 | 命令 | 命令 |

When the site has no established translation, choose the term the EmEditor UI itself uses in that language rather than a generic equivalent.

## TOML catalogs

The catalogs are `src/i18n/en.toml`, `src/i18n/ja.toml`, `src/i18n/ko.toml`, `src/i18n/zh-cn.toml`, and `src/i18n/zh-tw.toml`. `src/i18n/shared.toml` holds values that are not keyed by page language, including the root fallback page, and is not translated.

The key set is fixed. `src/i18n/validate.ts` lists every expected path in `EXPECTED_PATHS`, and `src/i18n/types.ts` describes the same shape in `Messages`. The validator requires every catalog to define exactly those leaves as strings and to carry the same `{placeholder}` tokens as English. An empty value passes the validator but is still a translation defect.

- Translate values only. Keys, table names, and comments keep their English form.
- Preserve key order, table order, grouping, blank lines, and the trailing newline, so the five files stay line-for-line parallel.
- Preserve every placeholder exactly: `{query}`, `{count}`, `{shown}`, `{total}`, `{year}`, and any other brace token. A renamed placeholder fails `bun run check:i18n`.
- Some values describe the file rather than the UI: `html.lang`, `html.og_locale`, and `language.name` take that language's own values. Copy the pattern the other catalogs use instead of translating the English value.
- `footer.copyright` keeps the `{year}` placeholder. `search.status` messages keep their quoted `{query}` placeholders.
- Comments stay in English in every file, matching the existing catalogs.

Removing a key:

1. Search the dotted key path across `src/`, including `src/i18n/validate.ts`, `src/i18n/types.ts`, and the components and scripts that read it.
2. If any code references it, stop and report. Deleting a key the validator requires fails `bun run check:i18n`, the build, and `bun run test`.
3. Remove it from all five files together.

Adding a key:

1. Add it to `EXPECTED_PATHS` in `src/i18n/validate.ts` and to `Messages` in `src/i18n/types.ts`.
2. Add it to all five catalogs at the same position, with the English value and four translations that agree.
3. Run `bun run check:i18n`. The schema change belongs to the user's request; report it rather than making it silently.

## Self-check before the verifier

Run these over each variant before sending it for verification:

- Compare the heading level sequence with English.
- Compare the counts of paragraphs, list items, tables, table rows, images, and code fences with English.
- Compare the link destinations and image sources with English.
- Confirm every `{toctree}` block and every `{include}` path matches English.
- Confirm every `{{version}}`, `{{pro}}`, `{{profree}}`, `{{mac}}`, and `{{win}}` token survives, and no other token was invented.
- Confirm every heading anchor matches English.
- Confirm every fenced code block's info string matches English.
- Search the variant for English prose left untranslated, then confirm each hit is a product name or an allowed term.
