# Sort A to Z command

## Summary

Sorts text in the current column in ascending order.

## Description

Sort text at the current column in ascending order. If the text does not contain alphabetical characters (A-Z and a-z), the command will attempt to sort by numerical value.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort A to Z**
- [All Commands](../tools/all_commands): **Sort** \> **Sort A to Z**
- Toolbar: ![Sort A to Z](../../images/sortinga-z.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_TEXT_A (4477)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4477);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4477
```
