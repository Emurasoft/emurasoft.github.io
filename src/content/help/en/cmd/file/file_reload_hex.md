# Reload as Binary (Hexadecimal View)

## Summary

Reloads the current file using Binary (Hexadecimal View) encoding.

## Description

This command reloads the current file from the disk using the Binary (Hexadecimal View)
encoding. If the document is changed within EmEditor, the prompt message
"Are you sure you want to abandon changes?" appears. Selecting **Yes**
will discard the changes without saving, and will reload the new contents.
Selecting **No** will abort reloading and will allow you to continue
editing the document.

## How to Run

- Default Menu: **File** \> **Reload** \> **Binary (Hexadecimal View)**
- [All Commands](../tools/all_commands): **File** \> **Reload**
\> **Binary (Hexadecimal View)**
- Toolbar: ![Reload button](../../images/reload.webp) (on
the arrow) > **System Default**
- Status Bar: (double-click on **Encodings**) \> **Binary (Hexadecimal View)**
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILE_RELOAD_HEX (4439)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4439);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4439
```
