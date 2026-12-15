# Capitalize command

## Summary

Capitalizes the first letter of each word in the selection.

## Description

Converts the first letter of each word in the selection to uppercase letters, and converts the other letters to lowercase letters.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Capitalize**
- [All Commands](../tools/all_commands): **Convert** \> **Capitalize**
- Toolbar: ![Capitalize](../../images/capitalize.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CAPITALIZE (4381)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseCapitalize);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseCapitalize
```
