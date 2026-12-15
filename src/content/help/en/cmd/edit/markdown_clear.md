# Clear All Formatting command

## Summary

Removes bold, italic and code formatting from the selected text.

## Description

Removes bold, italic and code formatting from the selected text. This command is available only when text is selected.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Clear All Formatting**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Clear All Formatting**
- Toolbar: ![Clear All Formatting](../../images/markdown_clear.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_CLEAR (23276)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23276);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23276
```
