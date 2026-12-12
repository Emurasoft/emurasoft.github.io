# Sort by Occurrence Descending command

## Summary

Sorts by occurrence in the current column in descending order.

## Description

Sorts by occurrence in the current column, in descending order.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort by Occurrence Descending**
- [All Commands](../tools/all_commands): **Sort** \> **Sort by Occurrence Descending**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_OCCURRENCE_D (4002)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4002);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4002
```
