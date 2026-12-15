# Favorite Files to Open command

## Summary

Opens a specified favorite file (multiple items).

## Description

Opens a specified favorite file (multiple items).

If the Shift key is held down when this command is selected in a menu, the file opens in the current window and replaces the current document, instead of opening in a new tab or window. While the Shift key is held down, the menu shows "(Replace Current Document)" after the file name. The menu does not show it when the current document is an empty new document, because the file replaces it anyway.

## How to Run

- Default Menu: **File** \> **Favorites** \> **Favorite File**
- [All Commands](../tools/all_commands): **File** \> **Favorites** \> **Favorite File**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FAVORITE_FILE1 (28928)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(28928);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 28928
```
