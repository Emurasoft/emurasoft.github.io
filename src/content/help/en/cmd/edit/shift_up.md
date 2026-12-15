# Line Up Extend command

## Summary

Extends the selection up one line.

## Description

Extends the selection up one line. If no text is selected, this command selects from the cursor position to the same position one line above.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection**
\> **Line Up Extend**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: Shift+UP ARROW
- Default Keyboard Shortcut (Mac): ⇧↑

## Plug-in Command ID

```
EEID_SHIFT_UP (4176)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.LineUp(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineUp true,1
```
