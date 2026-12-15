# Duplicate Line command

## Summary

Duplicates the current logical line.

## Description

Inserts a copy of the current logical line below it. If there is a selection, all logical lines in the selection are duplicated below the selection. In CSV mode with cells selected, the lines of the selected cells are duplicated.

## How to Run

- Default Menu: **Insert** \> **Duplicate Line**
- [All Commands](../tools/all_commands): **Insert** \> **Duplicate Line**
- Toolbar: ![Duplicate Line](../../images/duplicateline.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+SHIFT+Y
- Default Keyboard Shortcut (Mac): ⌥⇧⌘↓

## Plug-in Command ID

```
EEID_DUPLICATE_LINE (4328)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.DuplicateLine();
```

### \[VBScript\]

```vbscript
document.selection.DuplicateLine
```
