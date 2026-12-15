# Binary File to Base64 command

## Summary

Encodes a binary file as Base64.

## Description

Prompts for a file, encodes the file to the Base64 encoding, and inserts the result at the cursor position. If there is a selection, the result replaces the selection.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Binary File to Base64**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Binary File to Base64**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ENCODE_BASE64_BINARY (3944)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3944);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3944
```
