# Recently Closed Files command

## Summary

Opens a specified recently closed document (multiple items).

## Description

This command consists of multiple menu items, displaying a list of recently
closed
files. This command opens a specified file. The number of files to be
displayed as the recent files can be set on the
**Number of Recent**
**Files** text box on the
[**History** page](../../dlg/customize/history/index) of
the [**Customize** dialog box](../../dlg/customize/index),
under the **Tools** Menu (**Tools** \> **Customize** \> **History**).

If the Shift key is held down when this command is selected in a menu, the file opens in the current window and replaces the current document, instead of opening in a new tab or window. While the Shift key is held down, the menu shows "(Replace Current Document)" after the file name. The menu does not show it when the current document is an empty new document, because the file replaces it anyway.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Open**
\> **Recently Closed File** \> **(select file name)**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
From EEID_RECENT_CLOSED_FILE1 through EEID_RECENT_CLOSED_FILE1 + 63 (from 4800 through 4800 + 63)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID (4800 + i);  // i is an integer from 0
through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4800 + i  ' i is an integer from 0 through
63
```
