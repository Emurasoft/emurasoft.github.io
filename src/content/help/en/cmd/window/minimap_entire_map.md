# Show Entire Minimap command

## Summary

Shows the entire minimap.

## Description

Toggles whether the minimap shows the entire document. It is enabled only while the minimap is shown or **Show Minimap while Hovering** is turned on. This command is available only in the Professional edition, and only when the **Show markers on vertical scroll bar** check box is checked on the [**Scroll** page](../../dlg/properties/scroll/index) in the Configuration Properties dialog box. The setting is saved to the current configuration.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Window** \> **Scroll** \> **Show Entire Map**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MINIMAP_ENTIRE_MAP (3978)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3978);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3978
```
