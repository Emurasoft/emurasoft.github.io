# Uppercase command

## Summary

Converts the selection to uppercase.

## Description

Converts the selection to all uppercase letters. For instance, a will become A, ä will
become Ä, and λ will become Λ.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Uppercase**
- [All Commands](../tools/all_commands): **Convert** \> **Uppercase**
- Toolbar: ![Uppercase](../../images/make_upper.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+SHIFT+U
- Default Keyboard Shortcut (Mac): ⇧⌘U

## Plug-in Command ID

```
EEID_MAKE_UPPER (4149)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseUpperCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseUpperCase
```
