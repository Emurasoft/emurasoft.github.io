# Column Heading 0 command

## Summary

Unfreezes the column headings.

## Description

Unfreezes the column headings (lines). Row headings are not changed; to unfreeze them, use [Row Heading 0](row_heading_reset).

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Headings (Freeze Panes)** \> **Column Heading 0**
- [All Commands](../tools/all_commands): **CSV** \> **Headings (Freeze Panes)** \> **Column Heading 0**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Column Heading 0**
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_HEADING_RESET (3882)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3882);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3882
```
