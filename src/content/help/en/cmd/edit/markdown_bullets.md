# Bullets command

## Summary

Makes the selected lines an unordered list, or turns them back into paragraphs.

## Description

Makes the current line, or the selected lines, items of an unordered (bulleted) list. In a Markdown document, if the lines are already bulleted list items, this command turns them back into a paragraph.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Bullets**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Bullets**
- Toolbar: ![Bullets button](../../images/bullets.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_BULLETS (23266)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23266);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23266
```
