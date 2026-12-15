# Extract Matched Strings (Filter Toolbar) command

## Summary

Extracts matched strings into a new document.

## Description

Extracts matched strings into a new document. By default, only the first matched string in each line is extracted. To extract all matched strings, select **Extract all matched strings** in the [**Filter Extract Options** dialog box](../../dlg/filter_extract_options/index), which the [**Extract Options** command](filterbar_extract_options) displays.

This command can also be used in Fast View mode. If the filter is still running, EmEditor waits until the filter finishes.

This command works only while the Filter toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Filter Toolbar** \> **Extract Matched Strings**
- Toolbar: ![Extract Matched Strings](../../images/extract_all.webp) (Filter toolbar) >  **Extract Matched Strings**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILTERBAR_EXTRACT_MATCHES (4084)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4084);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4084
```
