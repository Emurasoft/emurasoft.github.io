# CSV Mode command

## Summary

Switches to CSV (comma-separated) mode.

## Description

Selects the CSV (Comma-separated) mode. More precisely, this command selects the first format in the list on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box, which is CSV by default.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): None
- Toolbar: ![CSV Mode](../../images/csv.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MODE_CSV (4459)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4459);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4459
```
