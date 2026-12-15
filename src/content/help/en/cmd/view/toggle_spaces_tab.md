# Insert Spaces for Tabs command

## Summary

Inserts spaces instead of tabs.

## Description

Inserts spaces instead of a tab character to indent when the Tab key is pressed. This command is unavailable if an .editorconfig file specifies `indent_style` for the document.

## How to Run

- Default Menu: **View** \> **Tab/Indent** \> **Insert Spaces for Tabs**
- [All Commands](../tools/all_commands): **View** \> **Tab/Indent** \> **Insert Spaces for Tabs**
- Toolbar:
![Insert Spaces for Tabs](../../images/space_tab24x16.webp)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_TOGGLE_SPACES_TAB (4541)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4541);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4541
```
