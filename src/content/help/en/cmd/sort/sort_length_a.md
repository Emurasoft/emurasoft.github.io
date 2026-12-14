# Sort Shortest to Longest command

## Summary

Sorts text in the current column by length in ascending order.

## Description

Sorts text at the current column by length in ascending order. The **Treat full-width characters as 2 characters when sorting by length** check box in the **Sort** page
of the **Customize** dialog box defines how full-width characters are counted.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Shortest to Longest**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Shortest to Longest**
- Toolbar: ![Sort Shortest to Longest](../../images/sort_length_a.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_LENGTH_A (3917)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3917);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3917
```
