# User-Defined DSV Mode command
## Summary

Switches to user-defined DSV (delimiter-separated) mode.

## Description

Selects the user-defined DSV (Delimiter-separated) mode. More precisely, this command selects the third format in the list on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box, which is user-defined DSV by default.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): None
- Toolbar: ![User-Defined DSV Mode](../../images/dsv.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MODE_DSV (4476)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4476);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4476
```
