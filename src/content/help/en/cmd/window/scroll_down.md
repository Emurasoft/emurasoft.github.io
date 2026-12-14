# Line Scroll Down command
## Summary

Scrolls the document down by one line.

## Description

Scrolls the document down by one line. However, the window scrolls two lines if the
**Double Line Scroll** check box is checked on the
[**Scroll** page](../../dlg/properties/scroll/index) in the Configuration Properties dialog box.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Window** \> **Scroll** \> **Line Down**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+DOWN ARROW
- Default Keyboard Shortcut (Mac): ⌥⌘↓

## Plug-in Command ID

```
EEID_SCROLL_DOWN (4171)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4171);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4171
```
