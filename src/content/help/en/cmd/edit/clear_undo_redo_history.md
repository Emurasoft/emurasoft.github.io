# Clear All Undo/Redo History command

## Summary

Clears all undo and redo history.

## Description

Clears all the undo and redo history. A confirmation message appears before the history is cleared. This command is not available if there is no undo or redo history.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Undo** \> **Clear All Undo/Redo History**
- Toolbar: ![Undo arrow](../../images/editundo.webp) (on the arrow) / ![Redo arrow](../../images/editredo.webp) (on the arrow)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CLEAR_UNDO_REDO_HISTORY (4063)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4063);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4063
```
