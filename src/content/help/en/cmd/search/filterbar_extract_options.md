# Extract Options (Filter Toolbar) command

## Summary

Specifies options for the Extract Matched Strings command.

## Description

Specifies options for the Extract Matched Strings command. This command displays the [**Filter Extract Options** dialog box](../../dlg/filter_extract_options/index), where you can select whether the [**Extract Matched Strings** command](filterbar_extract_matches) extracts the first matched string per line or all matched strings, and specify the delimiter.

This command works only while the Filter toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Filter Toolbar** \> **Extract Options**
- Toolbar: ![Extract Options](../../images/extract_all.webp) (Filter toolbar) >  **Extract Options**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILTERBAR_EXTRACT_OPTIONS (4086)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4086);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4086
```
