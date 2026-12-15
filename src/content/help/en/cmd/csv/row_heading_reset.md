# Row Heading 0 command

## Summary

Unfreezes row headings.

## Description

Unfreezes the row headings (columns). This command is available only in a CSV, TSV, or DSV mode.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Headings (Freeze Panes)** \> **Row Heading 0**
- [All Commands](../tools/all_commands): **CSV** \> **Headings (Freeze Panes)** \> **Row Heading 0**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Row Heading 0**
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ROW_HEADING_RESET (4091)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4091);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4091
```
