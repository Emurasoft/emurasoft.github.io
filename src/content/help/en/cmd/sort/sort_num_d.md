# Sort Largest to Smallest command

## Summary

Sorts numbers in the current column in descending order.

## Description

Sorts numbers at the current column in descending order. Lines that contain no number are sorted after all numbers. If the **Ignore leading non-numeric characters when sorting numbers/IP addresses** check box is selected on the [**Sort** page](../../dlg/customize/sort/index) of the **Customize** dialog box, text before the first number is ignored. If more than one line is selected, only the selected lines are sorted; otherwise, the entire document is sorted. In a CSV, TSV, or DSV mode, the current column (or the selected columns) is the key; in Normal mode, whole lines are compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Largest to Smallest**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Largest to Smallest**
- Toolbar: ![Sort Largest to Smallest](../../images/sorting9-0.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_NUM_D (4480)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4480);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4480
```
