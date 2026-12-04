# Display Tray Icon command

## Summary

Displays a new system tray icon.

## Description

This command displays an EmEditor tray icon on the Windows Taskbar notification area. It will not have any effect if an EmEditor tray icon
already exists.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **New** \> **Display Tray Icon**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_NEW_TRAY_ICON (4121)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4121);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4121
```
