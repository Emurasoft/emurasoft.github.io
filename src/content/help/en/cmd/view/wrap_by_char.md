# Wrap by Characters command

## Summary

Wraps lines by a specified number of characters.

## Description

Wraps each line after a specified length of characters (in bytes). This
command is equivalent to selecting **Specified Characters** from the
**Wrap by** drop-down list box
on the [**General** page](../../dlg/properties/general/index)
of the **[Configuration Properties](../../dlg/properties/index)** dialog box.

## How to Run

- Default Menu: **View** \> **Wrap by Characters**
- [All Commands](../tools/all_commands): **View** >
**Wrap by Characters**
- Toolbar: ![Wrap by Characters](../../images/wrapbychar.webp)
- Status Bar: None
- Default Shortcut Key: CTRL+2

## Plug-in Command ID

```
EEID_WRAP_BY_CHAR (4209)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4209);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4209
```
