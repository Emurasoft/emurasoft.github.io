# Unicode to Percent-encoding (Current Encoding) command

## Summary

Encodes the selected text as percent-encoding using the current encoding.

## Description

Encodes the selected text to the percent-encoding using the current encoding.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Unicode to Percent-encoding (Current Encoding)**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Unicode to Percent-encoding (Current Encoding)**
- Toolbar:
None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ENCODE_PERCENT (3855)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3855);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3855
```
