# Base64 to Plain Text (UTF-8) command

## Summary

Decodes the selected Base64-encoded text to plain text using UTF-8.

## Description

Decodes the selected Base64 encoded text to plain text using the UTF-8 encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Base64 to Plain Text (UTF-8)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Base64 to Plain Text (UTF-8)**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DECODE_BASE64_UTF8 (3941)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3941);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3941
```
