# Layout command

## Summary

Toggles this layout.

## Description

Toggles this layout (multiple items).

## How to Run

- Default Menu: **View** \> **Layouts** \> (**Layout**)
- [All Commands](../tools/all_commands): **View** \> **Layouts** \> (**Layout**)
- Toolbar: ![Layout](../../images/full_screen.webp)
- Status Bar: None
- Default Shortcut Key: F11
- Default Shortcut Key (Mac): ⌃⌘L, F11

## Plug-in Command ID

```
From EEID_LAYOUT1 through EEID_LAYOUT1 + 15 (from 22592 through 22592 + 15)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22592 + i);  // i is an integer from 0 through 15
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22592 + i  ' i is an integer from 0 through 15
```
