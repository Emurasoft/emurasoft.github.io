# Logical End Extend command

## Summary

Extends the selection to the end of the current logical line.

## Description

Extends the selection to the end of the current logical line.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection**
\> **Logical End Extend**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: ALT+SHIFT+END
- Default Keyboard Shortcut (Mac): ⌥⇧↓

## Plug-in Command ID

```
EEID_SHIFT_LOGICAL_END (4183)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.EndOfLine(true,eeLineLogical);
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine(true,eeLineLogical);
```
