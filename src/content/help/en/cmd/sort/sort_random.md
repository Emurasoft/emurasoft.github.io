# Sort Randomly command

## Summary

Sorts the lines randomly.

## Description

Sorts the lines in random order. If more than one line is selected, only the selected lines are sorted; otherwise, all lines in the document are sorted. No column is compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Randomly**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Randomly**
- Toolbar: ![Sort Randomly](../../images/sort_random.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_RANDOM (4003)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4003);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4003
```
