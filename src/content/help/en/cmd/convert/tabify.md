# Tabify command

## Summary

Converts equivalent spaces to tabs.

## Description

Converts selected spaces at the start of each line to tabs. The
converted number of spaces must be equal to the number of spaces set for a tab,
which
can be set in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Tabify**
- [All Commands](../tools/all_commands): **Convert** \> **Tabify**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_TABIFY (4356)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Tabify();
```

### \[VBScript\]

```vbscript
document.selection.Tabify
```
