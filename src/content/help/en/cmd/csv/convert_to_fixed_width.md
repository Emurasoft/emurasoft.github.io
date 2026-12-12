# Convert to Fixed-Width Columns command

## Summary

Converts the current separated value document to fixed-width columns using the current separator positions.

## Description

Converts the current separated value document to the fixed width columns using the current separator positions.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: (None)
- [All Commands](../tools/all_commands): **CSV** \> **Convert to** \> **Convert to Fixed-Width Columns**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CONVERT_TO_FIXED_WIDTH (3883)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3883);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3883
```
