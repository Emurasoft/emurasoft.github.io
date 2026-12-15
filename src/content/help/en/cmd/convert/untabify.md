# Untabify command

## Summary

Converts tabs to equivalent spaces.

## Description

Converts all tabs in the selected lines to the equivalent number of spaces. The
number of spaces set for a tab
can be set in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Untabify**
- [All Commands](../tools/all_commands): **Convert** \> **Untabify**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_UNTABIFY (4357)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Untabify();
```

### \[VBScript\]

```vbscript
document.selection.Untabify
```
