# Reload as Same Encoding command

## Summary

Reloads the current file using the same encoding.

## Description

This command reloads the current file from the disk. If changes exist
on the file since the last reloaded or opened period, this command will replace the
document with the latest contents. If the document was changed, the prompt message "Are you sure you want to discard your changes?"
appears. Selecting **Yes** will discard the changes without saving, and
will reload the new contents. Selecting **No** will abort reloading and
will allow you to continue editing the document.

## How to Run

- Default Menu: **File** \> **Reload** \> **Same Encoding**
- [All Commands](../tools/all_commands): **File** \> **Reload**
\> **Same Encoding**
- Toolbar: ![Reload button](../../images/reload.webp) (not
on the arrow)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILE_RELOAD (4109)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4109);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4109
```
