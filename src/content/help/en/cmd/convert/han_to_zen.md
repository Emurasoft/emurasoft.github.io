# Full-Width command

## Summary

Converts half-width characters to full-width characters.

## Description

Converts all selected half-width characters to full-width characters.
Full-width characters are typically included in Eastern Asian language
fonts.

## How to Run

- Default Menu: **Convert** \> **Full-Width**
- [All Commands](../tools/all_commands): **Convert** \> **Full-Width**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_HAN_TO_ZEN (4152)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```
