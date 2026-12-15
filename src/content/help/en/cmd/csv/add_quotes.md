# Quote All Cells command

## Summary

Encloses all cells in a CSV document in double quotes.

## Description

Quotes all cells in the CSV document with double-quotes.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Advanced** \> **Quote All Cells**
- [All Commands](../tools/all_commands): **CSV** \> **Advanced** \> **Quote All Cells**
- Toolbar: ![CSV Converter toolbar button](../../images/convert_to.webp) \+ **Quote All Cells**
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ADD_QUOTES (3966)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3966);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3966
```
