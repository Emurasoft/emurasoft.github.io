# Remove Newline Characters command

## Summary

Joins the selected lines of each paragraph by removing the newline characters between them.

## Description

Removes the newline characters between the selected lines, joining the lines of each paragraph into one line. Empty lines are kept. Similar to [**Join Lines** command](join_lines), but this command does not
insert a space between the joined lines or remove their leading white space.

If there is no selection, EmEditor asks whether to select the entire document. This command is not available in CSV mode, with a vertical selection or multiple selections, or while lines are hidden by a filter.

## How to Run

- Default Menu: **Convert** \> **Remove Newline Characters**
- [All Commands](../tools/all_commands): **Convert** \> **Remove Newline Characters**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DELETE_CR_WRAP (4144)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatDeleteNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatDeleteNL
```
