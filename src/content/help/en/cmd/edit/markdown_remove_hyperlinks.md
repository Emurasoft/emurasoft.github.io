# Remove Hyperlinks command

## Summary

Removes hyperlinks.

## Description

Removes the hyperlinks in the selection, and keeps their link text. This command is available only when text is selected.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Remove Hyperlinks**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Remove Hyperlinks**
- Toolbar: ![Remove Hyperlinks](../../images/remove_hyperlinks.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_REMOVE_HYPERLINKS (23272)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23272
```
