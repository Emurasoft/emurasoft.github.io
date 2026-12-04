# Save as Binary (Hexadecimal View) command

## Summary

Saves the current file using Binary (Hexadecimal View) encoding.

## Description

This command saves the current file using the Binary (Hexadecimal View) encoding, unless the
document is untitled. If the document is untitled, the **Save As** dialog box appears,
which allows you to enter a file name to save the file as.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Save**
\> **Save with Encoding** \> **Save as Binary (Hexadecimal View)**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILE_SAVE_HEX (4441)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4441);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4441
```
