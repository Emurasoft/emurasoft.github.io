# Sort Reverse command

## Summary

Sorts in reverse order.

## Description

Reverses the order of the lines. If more than one line is selected, only the selected lines are reversed; otherwise, the order of all lines in the document is reversed. No column is compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Reverse**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Reverse**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_REVERSE (4039)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4039);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4039
```
