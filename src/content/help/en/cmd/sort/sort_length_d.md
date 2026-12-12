# Sort Longest to Shortest command

## Summary

Sorts text in the current column by length in descending order.

## Description

Sorts text at the current column by length in descending order. The **Treat full-width characters as 2 characters when sorting by length** check box in the **Sort** page
of the **Customize** dialog box defines how full-width characters are counted.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Longest to Shortest**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Longest to Shortest**
- Toolbar: ![Sort Longest to Shortest](../../images/sort_length_d.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_LENGTH_D (3918)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3918);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3918
```
