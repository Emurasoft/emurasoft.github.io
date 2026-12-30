# Numbering command

## Summary

Makes the selected lines an ordered list, or turns them back into paragraphs.

## Description

Makes the current line, or the selected lines, items of an ordered (numbered) list. In a Markdown document, if the lines are already numbered list items, this command turns them back into a paragraph.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Numbering**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Numbering**
- Toolbar: ![Numbering button](../../images/markdown_numbering.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_NUMBERING (23265)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23265);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23265
```
