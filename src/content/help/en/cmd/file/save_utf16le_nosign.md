# Save as UTF-16LE without Signature command

## Summary

Saves the current file using Unicode (UTF-16LE) encoding without a signature.

## Description

This command saves the current file using the
Unicode (UTF-16LE) encoding without signature, unless the document is untitled.
If the document is untitled, the **Save As** dialog box appears,
which allows you to enter a file name to save the file as.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Save**
\> **Save with Encoding** \> **Save as UTF-16LE without Signature**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_SAVE_UTF16LE_NOSIGN (4484)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4484);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4484
```
