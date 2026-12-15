# Delete Duplicate Lines command

## Summary

Deletes duplicate lines in the selection or the entire document.

## Description

Deletes duplicate lines in the selection or in the entire document. The first instance of the duplicate line will be retained. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Delete Duplicate Lines**
- [All Commands](../tools/all_commands): **Sort** \> **Delete Duplicate Lines**
- Toolbar: ![Delete Duplicate Lines](../../images/deleteduplicatelines.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DELETE_DUPLICATE (4564)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4564);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4564
```
