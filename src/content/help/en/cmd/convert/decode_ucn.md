# Universal Character Names to Unicode command

## Summary

Decodes the selected text from universal character names.

## Description

Decodes the selected text from Universal Character Names into the equivalent Unicode.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Encode/Decode** \> **Universal Character Names to Unicode**
- [All Commands](../tools/all_commands): **Convert** \> **Encode/Decode Selection** \> **Universal Character Names to Unicode**
- Toolbar:
![Universal Character Names to Unicode](../../images/ucs2uni24x16.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DECODE_UCN (4528)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4528);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4528
```
