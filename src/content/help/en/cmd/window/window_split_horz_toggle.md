# Toggle Horizontal Split command

## Summary

Toggles the horizontal window split.

## Description

If the current window is not split, this command
will split the current window into horizontal panes, and will fix the split position
at the center of the window immediately. If the current window is split only vertically, this command will add a horizontal split at the center of the window, making four panes. If the current window is already
split horizontally, this command will remove the horizontal split from the
current window and keep any vertical split.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Window**
\> **Split** \> **Toggle Horizontal Split**
- Toolbar: ![Toggle Horizontal Split](../../images/windowsplithorzfix.webp)
- Status Bar: None
- Default Shortcut Key: CTRL + -
- Default Shortcut Key (Mac): ⌥⌘-

## Plug-in Command ID

```
EEID_WINDOW_SPLIT_HORZ_TOGGLE (4385)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4385);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4385
```
