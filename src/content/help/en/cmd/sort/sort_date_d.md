# Sort Date and Time Newest to Oldest command

## Summary

Sorts date and time in the current column in descending order.

## Description

Sorts date and time at the current column in descending order. If more than one line is selected, only the selected lines are sorted; otherwise, the entire document is sorted. In a CSV, TSV, or DSV mode, the current column (or the selected columns) is the key; in Normal mode, whole lines are compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Date and Time Newest to Oldest**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Date and Time Newest to Oldest**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_DATE_D (3973)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3973);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3973
```
