# Advanced Open command

## Summary

Opens existing files with advanced options.

## Description

This command displays the [**Advanced Open** dialog box](../../dlg/advanced_open/index), where you can split a file with newlines at every specified number of bytes, and run a macro against each opened document while opening multiple files.

## How to Run

- Default Menu: **File** \> **Advanced Open**
- [All Commands](../tools/all_commands): **File** \> **Open** \> **Advanced Open**
- Toolbar: ![Advanced Open](../../images/advanced_open.webp)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_ADVANCED_OPEN (4051)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4051);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4051
```
