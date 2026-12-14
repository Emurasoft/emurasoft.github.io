# Sort Fewest to Most Words command

## Summary

Sorts text in the current column by word count in ascending order.

## Description

Sorts text at the current column by the number of words in ascending order.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort Fewest to Most Words**
- [All Commands](../tools/all_commands): **Sort** \> **Sort Fewest to Most Words**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_WORDS_A (3945)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3945);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3945
```
