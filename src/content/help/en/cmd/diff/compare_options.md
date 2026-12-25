# Compare with Options command

## Summary

Compares the two most recently viewed documents with an option to specify settings.

## Description

Opens the [**Compare Files** wizard](../../dlg/compare_wizard/index), where you can specify options, and compares the two most recently viewed documents.

Documents in Fast View mode can also be compared, after all the lines of the documents are found. The [**Ignore Comments**](ignore_comment), [**Copy to Other**](copy_to_other), and [**Copy All to Other**](copy_all_to_other) commands are not available when a document is in Fast View mode.

## How to Run

- Default Menu: **Compare** \> **Compare with Options**
- [All Commands](../tools/all_commands): **Compare** \> **Compare with Options**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_COMPARE_OPTIONS (4493)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4493);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4493
```
