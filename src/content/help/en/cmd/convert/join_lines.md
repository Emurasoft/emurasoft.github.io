# Join Lines command

## Summary

Joins the selected lines of each paragraph into one line, with a space between the joined lines.

## Description

Joins the selected lines of each paragraph into one line. The leading spaces, tabs, and full-width spaces of each joined line are replaced with one space. Empty lines are kept. Similar to [**Remove Newline Characters** command](delete_cr_wrap), but this command inserts a space between the joined lines.

If there is no selection, EmEditor asks whether to select the entire document. This command is not available in CSV mode, with a vertical selection or multiple selections, or while lines are hidden by a filter.

## How to Run

- Default Menu: **Convert** \> **Join Lines**
- [All Commands](../tools/all_commands): **Convert** \> **Join Lines**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_JOIN_LINES (4378)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatJoinLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatJoinLines
```
