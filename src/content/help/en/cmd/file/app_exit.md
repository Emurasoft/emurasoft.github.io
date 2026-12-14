# Close command

## Summary

Closes the current file.

## Description

Closes the current window. If the document has been modified, the prompt
message appears to select whether you want to save the changes or not.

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
document.close();
```

### \[VBScript\]

```vbscript
document.close
```
