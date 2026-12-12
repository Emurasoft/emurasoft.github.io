# CSV (multiple items) command

## Summary

Shows the document as the specified separated value mode (multiple items).

## Description

Shows the document as the specified separated value mode.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **(CSV)**
- [All Commands](../tools/all_commands): **CSV** \> **(CSV)**
- Toolbar: ![CSV button](../../images/csv_mode.webp) (CSV)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
From EEID_SV_MODE through EEID_SV_MODE + 63 (from 22528 through 22528 + 63)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22528 + i); //i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22528 + i 'i is an integer from 0 through 63
```
