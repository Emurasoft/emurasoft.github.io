# Plain Text to Base64 (Current Encoding) command

## Summary

Encodes the selected plain text as Base64 using the current encoding.

## Description

Encodes the selected plain text to the Base64 encoding using the current encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Plain Text to Base64 (Current Encoding)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Plain Text to Base64 (Current Encoding)**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ENCODE_BASE64 (3940)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3940);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3940
```
