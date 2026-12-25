# Go To Definition command {{win}}

## Summary

Goes to the symbol definition.

## Description

Opens the file that defines the symbol at the cursor, and moves the cursor to the definition. The definition is found with the Language Server Protocol.

This command is available only when a language server that supports it is enabled on the [**Language Server** page](../../dlg/properties/language_server/index) of the current configuration's properties.

## How to Run

- Default Menu: **Search** \> **Go To Definition**
- [All Commands](../tools/all_commands): **Search** \> **Go To Definition**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_GO_TO_DEFINITION (23242)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23242);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23242
```
