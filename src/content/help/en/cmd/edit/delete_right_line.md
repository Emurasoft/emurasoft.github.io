# Delete Right Line command

## Summary

Deletes text to the right of the cursor on the current line.

## Description

Deletes text from the cursor position to the end of the logical line at the
cursor. If text is selected, this command deletes text from the start of the selection to the end of the logical line at the end of the selection.

## How to Run

- Default Menu: **Edit** \> **Advanced** \> **Delete Right Line**
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Right Line**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DELETE_RIGHT_LINE (4191)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4191);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4191
```
