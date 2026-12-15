# Show Minimap while Hovering command

## Summary

Shows the minimap when the mouse hovers over the vertical scroll bar.

## Description

Toggles whether the minimap is shown while the mouse is hovered on the vertical scroll bar. This command is disabled while the minimap is always shown. This command is available only in the Professional edition, and only when the **Show markers on vertical scroll bar** check box is checked on the [**Scroll** page](../../dlg/properties/scroll/index) in the Configuration Properties dialog box. The setting is saved to the current configuration.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Window** \> **Scroll** \> **Show Minimap while Hovering**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MINIMAP_HOVER (4044)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4044);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4044
```
