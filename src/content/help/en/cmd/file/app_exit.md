# Close command

## Summary

Closes the current file.

## Description

Closes the current document. If the document has been modified, the prompt
message appears to select whether you want to save the changes or not.

If the document is the last open document and **Do not close the last document when selecting the Close command** is selected on the [**Window** page](../../dlg/customize/window/index) of the **Customize** dialog box (the default), the document is replaced by a new empty document instead, and the window stays open.

If this command is run with its keyboard shortcut while a custom bar has the keyboard focus, the custom bar is closed instead.

If the Shift key is held down when this command is selected in a menu, all documents are closed, as with the [**Close All** command](exit_all). While the Shift key is held down, the menu shows "(All Documents)" after the command name.

## How to Run

- Default Menu: **File** \> **Close**
- [All Commands](../tools/all_commands): **File** \> **Close**
\> **Close**
- Toolbar: ![Close button](../../images/appexit.webp)
- Status Bar: None
- Default Shortcut Key: CTRL+F4 or CTRL+W
- Default Shortcut Key (Mac): ⌘W

## Plug-in Command ID

```
EEID_APP_EXIT (4117)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4117);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4117
```
