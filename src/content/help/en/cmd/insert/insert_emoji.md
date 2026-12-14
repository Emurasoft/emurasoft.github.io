# Insert Emoji command

## Summary

Opens the Windows emoji panel to insert emoji, kaomoji and symbols.

## Description

Opens the Windows emoji panel (the same panel as the Windows logo key + Period) at the cursor. The emoji, kaomoji and symbols you select in the panel are inserted at the cursor as text. GIFs and other images cannot be inserted. This command is available on Windows 10 version 1709 or later, and is not available when the document is read-only.

## How to Run

- Default Menu: **Insert** \> **Emoji**
- [All Commands](../tools/all_commands): **Insert** \> **Emoji**
- Toolbar: ![Insert Emoji](../../images/insert_emoji.webp)
- Status Bar: None
- Default Keyboard Shortcut: None
- Default Keyboard Shortcut (Mac): ⌃⌘Space

## Plug-in Command ID

```
EEID_INSERT_EMOJI (23294)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23294);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23294
```
