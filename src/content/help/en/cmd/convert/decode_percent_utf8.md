# Percent-encoding to Unicode (UTF-8) command

## Summary

Decodes the selected text from percent-encoding to Unicode using UTF-8.

## Description

Decodes the selected text from the percent-encoding into the equivalent Unicode text using the UTF-8 encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Percent-encoding to Unicode (UTF-8)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Percent-encoding to Unicode (UTF-8)**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DECODE_PERCENT_UTF8 (3856)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3856);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3856
```
