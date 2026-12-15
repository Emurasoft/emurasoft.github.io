# Percent-encoding to Unicode (Current Encoding) command

## Summary

Decodes the selected percent-encoded text to Unicode using the current encoding.

## Description

Decodes the selected text from the percent-encoding into the equivalent Unicode text using the current encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Percent-encoding to Unicode (Current Encoding)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Percent-encoding to Unicode (Current Encoding)**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DECODE_PERCENT (3854)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3854);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3854
```
