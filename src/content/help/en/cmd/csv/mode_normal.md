# Normal Mode command

## Summary

Exits separated value view mode.

## Description

Clears the separated value view mode.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Normal Mode**
- [All Commands](../tools/all_commands): **CSV** \> **Normal Mode**
- Toolbar: ![Normal Mode](../../images/default_mode.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MODE_NORMAL (4472)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4472);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4472
```
