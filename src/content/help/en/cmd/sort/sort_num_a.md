# Sort Smallest to Largest command

## Summary

Sorts numbers in the current column in ascending order.

## Description

Sort numbers at the current column in ascending order. This command will not function for non-numerical characters.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Smallest to Largest**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Smallest to Largest**
- Toolbar: ![Sort Smallest to Largest](../../images/sorting0-9.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_NUM_A (4479)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4479);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4479
```
