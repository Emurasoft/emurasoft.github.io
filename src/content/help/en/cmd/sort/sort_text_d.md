# Sort Z to A command

## Summary

Sorts text in the current column in descending order.

## Description

Sort text at the current column in descending order. If the text does not contain alphabetical characters (A-Z and a-z), the command will attempt to sort via numerical value.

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
