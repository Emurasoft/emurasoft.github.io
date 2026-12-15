# Automatically Add Separators command

## Summary

Automatically detects and adds separators in Normal mode to prepare for conversion to fixed-width columns.

## Description

Automatically detects and adds separators while in the normal mode to prepare for conversion into the fixed width columns.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **CSV** \> **Separators** \> **Automatically Add Separators**
- Toolbar: ![Columns/Separators toolbar button](../../images/columns_separators.webp) \+ Automatically Add Separators
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_AUTO_ADD_SEPARATORS (3885)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3885);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3885
```
