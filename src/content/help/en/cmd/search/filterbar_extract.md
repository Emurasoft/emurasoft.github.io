# Extract All (Filter Toolbar) command
## Summary

Extracts all filtered lines to a new document.

## Description

Extracts all filtered lines into a new document.

This command can also be used in Fast View mode. If the filter is still running, EmEditor waits until the filter finishes.

This command works only while the Filter toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Filter Toolbar** \> **Extract All Lines**
- Toolbar: ![Extract All](../../images/extract_all.webp) (Filter toolbar) > **Extract All Lines**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILTERBAR_EXTRACT (3928)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3928);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3928
```
