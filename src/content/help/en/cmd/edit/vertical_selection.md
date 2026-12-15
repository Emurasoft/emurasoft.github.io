# Vertical Selection command

## Summary

Inserts a vertical selection at the cursor position (or the position pointed to on the ruler).

## Description

Inserts a vertical selection at the cursor position (or at the pointed position on the ruler) on every line from the top to the bottom of the document, or of the narrowed range. This command is not available if the **Enable Multiple Selections** option is off, or in cell selection mode of a CSV document.

## How to Run

- Default Menu: **Edit** \> **Vertical Selection**
- [All Commands](../tools/all_commands): **Edit** \> **Selection Mode** \> **Vertical Selection**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_VERTICAL_SELECTION (3889)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3889);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3889
```
