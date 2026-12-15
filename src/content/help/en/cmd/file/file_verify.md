# Verify command

## Summary

Verifies that the current document is identical to the original file.

## Description

This command displays the **[File Verification Results](../../dlg/file_verify_result/index)** dialog box, where you can see the outcome of the file verification process.

This command is available only when the document has been saved to a file and has not been modified.

## How to Run

- Default Menu: **File** \> **Verify**
- [All Commands](../tools/all_commands): **File** \> **Verify**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILE_VERIFY (23279)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23279);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23279
```
