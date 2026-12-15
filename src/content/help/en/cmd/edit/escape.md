# Cancel command

## Summary

Cancels the current selection.

## Description

Unselects any selection on the current document. If there are multiple selections, this command collapses each selection to its cursor and keeps the multiple cursors. While a CSV cell is being edited, this command cancels the edit.

If the Start window, the completion list, or the Clipboard history list is displayed, this command closes it instead. Otherwise, if the Output Bar or the Syntax Checker is displayed, this command closes it instead, and if a CSV syntax check is running, this command cancels it. If nothing is selected and the **Close when Esc is pressed** check box is checked on the [**Search** page](../../dlg/customize/search/index) of the **Customize** dialog box, this command closes the Find toolbar and the Filter toolbar.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection**
\> **Collapse**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: ESC
- Default Keyboard Shortcut (Mac): Esc

## Plug-in Command ID

```
EEID_ESCAPE (4187)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4187);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4187
```
