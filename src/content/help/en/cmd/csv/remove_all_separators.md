# Remove All Separators command

## Summary

Removes all separators in Normal mode.

## Description

Removes all the separators while in the normal mode.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **CSV** \> **Separators** \> **Remove All Separators**
- Toolbar: ![Columns/Separators toolbar button](../../images/columns_separators.webp) \+ Remove All Separators
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_REMOVE_ALL_SEPARATORS (3886)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3886);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3886
```
