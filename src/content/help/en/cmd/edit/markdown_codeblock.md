# Code Block command

## Summary

Sets the current line as a code block.

## Description

Sets the current line, or the selected lines, as a code block.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Code Block**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Code Block**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_CODEBLOCK (23264)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23264);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23264
```
