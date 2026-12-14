# Cell Selection Mode command

## Summary

Toggles cell selection mode in CSV documents.

## Description

Toggles the cell selection mode in CSV documents.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Cell Selection Mode**
- [All Commands](../tools/all_commands): **CSV** \> **Cell Selection Mode**
- Toolbar: ![Cell Selection Mode](../../images/cell_selection_mode.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CSV_CELL_MODE (3959)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3959);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3959
```
