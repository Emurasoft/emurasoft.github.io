# Sort Largest to Smallest command

## Summary

Sorts numbers in the current column in descending order.

## Description

Sort numbers at the current column in descending order. This command will not function for non-numerical characters.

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
