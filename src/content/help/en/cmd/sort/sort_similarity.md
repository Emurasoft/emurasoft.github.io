# Sort by Similarity command

## Summary

Sorts by similarity to the current line of the current column.

## Description

Sorts by similarity to the current line of the current column. If more than one line is selected, only the selected lines are sorted; otherwise, the entire document is sorted. In a CSV, TSV, or DSV mode, the current column (or the selected columns) is the key; in Normal mode, whole lines are compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort by Similarity**
- [All Commands](../tools/all_commands): **Sort** \> **Sort by Similarity**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_SIMILARITY (23286)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23286);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23286
```
