# List of New Configurations command

## Summary

Creates a new file with a specified configuration (multiple items).

## Description

This command consists of multiple menu items. You can select from the predefined
configurations. This command creates a new file with the specified
configuration. You can edit, delete, or add configurations in the
[**Define Configurations** dialog box](../../dlg/configurations/index).

If the Shift key is held down when this command is selected in a menu, the new document replaces the current document in the current window, instead of opening in a new tab or window. While the Shift key is held down, the menu shows "(Replace Current Document)" after the command name. The menu does not show it when the current document is an empty new document, because the new document replaces it anyway.

## How to Run

- Default Menu: **File** \> **New** \> **(configuration name)**
- [All Commands](../tools/all_commands): **File** \> **New** \> **(configuration name)**
- Toolbar: ![New Text](../../images/filenew.webp) (on
the arrow) + (configuration name)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
From EEID_FILE_NEW_CONFIG through EEID_FILE_NEW_CONFIG + 255 (from 7168 through 7168 + 255)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7168 + i);  // i is an integer from 0
through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7168 + i  ' i is an integer from 0 through 255
```
