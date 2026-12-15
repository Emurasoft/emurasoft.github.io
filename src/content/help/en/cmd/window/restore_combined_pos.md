# Restore Tabbed Window Position command

## Summary

Restores the tabbed window to the previously saved position.

## Description

This command restores the tabbed window to the previously saved position. The tabbed window position is saved automatically when the tabbed window is closed after it has been moved or resized, or when tabs are disabled while the **Restore tabbed window position** check box is checked on the [**Window** page](../../dlg/customize/window/index) of the
[**Customize** dialog box](../../dlg/customize/index). The command is disabled until a position has been saved.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Window**
\> **Restore** \> **Restore Tabbed Window Position**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_RESTORE_COMBINED_POS (4543)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4543);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4543
```
