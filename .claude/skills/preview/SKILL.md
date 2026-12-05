---
name: preview
description: Preview a page of the EmEditor Help site in the default browser. Use this skill whenever the user asks to preview, view, open, or show a page of the local EmEditor Help site, or pastes a help.emeditor.com or workers.dev URL and wants to see it.
---

# Preview

Open a page of the EmEditor Help site in the default browser. The script makes sure a dev server is available, opens the page, and leaves the server running for the next preview.

## When not to use it

This skill shows a page to the user. When the task is for you to navigate, measure, or inspect pages yourself, use the `playwright-check` skill instead; it drives the site in a browser without opening a window on the user's desktop.

## Consent

A preview opens a browser window on the user's desktop. Before running the script for a preview, ask the user to confirm once, naming the page or URL they want to see, and wait for an explicit yes. Do not open the browser without that confirmation. `--stop` opens nothing and needs no confirmation.

## Usage

Run the script from the repository root with the PowerShell tool:

```powershell
bun .claude/skills/preview/scripts/preview.ts
bun .claude/skills/preview/scripts/preview.ts "ja"
bun .claude/skills/preview/scripts/preview.ts "/en/cmd/"
bun .claude/skills/preview/scripts/preview.ts "ja" "/cmd/csv/"
bun .claude/skills/preview/scripts/preview.ts "zh-cn" "/dlg/"
bun .claude/skills/preview/scripts/preview.ts "zh-tw" "/support/"
bun .claude/skills/preview/scripts/preview.ts "src/content/help/en/cmd/csv/align_center.md"
bun .claude/skills/preview/scripts/preview.ts "src/content/help/ja/cmd"
bun .claude/skills/preview/scripts/preview.ts "https://help.emeditor.com/ko/features/"
bun .claude/skills/preview/scripts/preview.ts "https://emeditor-help.makoto-679.workers.dev/zh-cn/support/"
```

| Arguments | Opens |
| --- | --- |
| none | the English homepage, `/en/` |
| `ja` | the Japanese homepage |
| `zh-cn /dlg/` | the Simplified Chinese dialog reference |
| `zh-tw /support/` | the Traditional Chinese support page |
| `/en/cmd/` | the English command reference |
| `ja /cmd/csv/` | the Japanese CSV command reference |
| a Help page file | the page that file is served at |
| a Help page folder | the section page its `index.md` is served at |
| a full URL | the same page, previewed on the local dev server |

A page file is a Markdown file under `src/content/help/`, or a folder there containing `index.md`. Its first folder names the language and the rest of the path is the URL, with a trailing `/index` dropped: `src/content/help/en/cmd/csv/align_center.md` is served at `/en/cmd/csv/align_center`, and `src/content/help/ja/cmd/index.md` at `/ja/cmd/`. A page file already names its language, so pass it alone rather than with a language argument.

Every Help route starts with a language code: `en`, `ja`, `ko`, `zh-cn`, or `zh-tw`. A site path given without a language is treated as English, so `/cmd/csv/` opens `/en/cmd/csv/`. Section pages end with `/` and leaf pages do not, and the dev server accepts both shapes.

A full URL may be on `help.emeditor.com` or on the Worker's `*.workers.dev` address. Only the language and the path are used, and the page always opens locally.

## What it does

1. Reads `.astro/dev.json`, the lock file Astro writes for a running dev server, and requests `/en/` from that server. The English homepage must carry the Help site's canonical host, so a different project's Astro that happens to hold the port is not reused.
2. Without a healthy lock server, requests `/en/` from `http://localhost:4321` and reuses the server it finds there.
3. Otherwise runs `bun run dev -- --background`. Astro waits until the server is ready, chooses 4321 or the next free port, and records the real port. The page opens there.
4. The server stays running after the command returns, so the next preview is immediate.

The script prints JSON with `url`, `language`, `path`, and `server` (`started`, `port`, `pid`). Report the opened URL to the user. Do not start a dev server yourself; the script owns it.

## Stopping

```powershell
bun .claude/skills/preview/scripts/preview.ts --stop
```

This stops only a background server this skill started. It refuses to stop a `bun run dev` that the developer runs in a terminal. Leave the server running when another preview is likely soon, and stop it when the preview work is done.
