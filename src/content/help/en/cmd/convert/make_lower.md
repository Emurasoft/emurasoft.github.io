# Lowercase command

## Summary

Converts the selection to lowercase.

## Description

Converts the selection to all lowercase letters. For instance, A will become a, Ä
will become ä, and Λ will become λ.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Lowercase**
- [All Commands](../tools/all_commands): **Convert** \> **Lowercase**
- Toolbar: ![Lowercase](../../images/make_lower.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+U
- Default Keyboard Shortcut (Mac): ⌘U

## Plug-in Command ID

```
EEID_MAKE_LOWER (4150)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseLowerCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseLowerCase
```
