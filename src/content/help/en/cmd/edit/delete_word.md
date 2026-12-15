# Delete Word command

## Summary

Deletes the word at the cursor.

## Description

Deletes the word at the cursor, including the white space that follows the word. This command deletes white space if there is no text present at the cursor position. If text is selected, this command deletes the selection.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Word**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+SHIFT+DELETE
- Default Keyboard Shortcut (Mac): ⌥⇧⌦

## Plug-in Command ID

```
EEID_DELETE_WORD (4194)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4194);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4194
```
