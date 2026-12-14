# Bottom Extend command

## Summary

Extends the selection to the bottom of the document.

## Description

Extends the selection to the bottom of the file.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection**
\> **Bottom Extend**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+SHIFT+END
- Default Keyboard Shortcut (Mac): ⇧⌘↓, ⇧⌘End

## Plug-in Command ID

```
EEID_SHIFT_BOTTOM (4185)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.EndOfDocument(true);
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument true
```
