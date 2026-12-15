# TSV Mode command

## Summary

Switches to TSV (tab-separated) mode.

## Description

Selects the TSV (Tab-separated) mode. More precisely, this command selects the second format in the list on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box, which is TSV by default.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): None
- Toolbar: ![TSV Mode](../../images/tsv.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MODE_TSV (4471)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4471);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4471
```
