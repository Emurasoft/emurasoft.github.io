# Insert Newline Characters command

## Summary

Inserts newline characters at wrap points in the current selection.

## Description

Inserts newline characters at wrap points in the selection. Similar to [**Split Lines** command](split_lines), but this command does not
remove a space at each line before the newline character. The newline character will
match to the newline character used at the current line.

If there is no selection, EmEditor asks whether to select the entire document. This command is available only when the document is wrapped (not **No Wrap**), and not with a vertical selection or multiple selections.

## How to Run

- Default Menu: **Convert** \> **Insert Newline Characters**
- [All Commands](../tools/all_commands): **Convert** \> **Insert Newline Characters**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_INSERT_CR_WRAP (4143)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatInsertNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatInsertNL
```
