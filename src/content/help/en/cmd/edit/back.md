# Delete Left Character command

## Summary

Deletes the selection, or deletes one character to the left of the cursor.

## Description

Deletes the selected text (if any), or deletes one character to the
left of the cursor if no text is selected.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Left Character**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: Backspace
- Default Keyboard Shortcut (Mac): ⌫, ⌃H

## Plug-in Command ID

```
EEID_BACK (4186)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.DeleteLeft(1);
```

### \[VBScript\]

```vbscript
document.selection.DeleteLeft 1
```
