# Arrange by Name command

## Summary

Arranges tabs by name.

## Description

Arranges tabs by name (alphabetically). In ascending order, untitled documents will be placed before titled documents. If the [**Auto Arrange** command](auto_sort) is checked, this command is called each time when a file is opened or saved as a name, and automatically arranged. If the
[**Auto Arrange** command](auto_sort)
is not checked, this command is called once. This command is available only when tabs are enabled.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **View** \> **Arrange Tabs by**
\> **Name**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_SORT_FILE_NAME (4398)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4398);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4398
```
