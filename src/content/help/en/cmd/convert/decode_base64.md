# Base64 to Plain Text (Current Encoding) command

## Summary

Decodes the selected Base64-encoded text to plain text using the current encoding.

## Description

Decodes the selected Base64 encoded text to plain text using the current encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Base64 to Plain Text (Current Encoding)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Base64 to Plain Text (Current Encoding)**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DECODE_BASE64 (3939)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3939);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3939
```
