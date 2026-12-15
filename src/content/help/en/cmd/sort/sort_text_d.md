# Sort Z to A command

## Summary

Sorts text in the current column in descending order.

## Description

Sorts text at the current column in descending order. To compare digits as numbers, select the **Treat digits as numbers** check box and clear the **Fast Binary Comparison (Ignore Locale)** check box on the [**Sort** page](../../dlg/customize/sort/index) of the **Customize** dialog box. If more than one line is selected, only the selected lines are sorted; otherwise, the entire document is sorted. In a CSV, TSV, or DSV mode, the current column (or the selected columns) is the key; in Normal mode, whole lines are compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Z to A**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Z to A**
- Toolbar: ![Sort Z to A](../../images/sortingz-a.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_TEXT_D (4478)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4478);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4478
```
