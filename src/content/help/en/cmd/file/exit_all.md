# Close All command

## Summary

Closes all open files.

## Description

This command closes all opened files. If a modified file exists, a prompt
message appears to select whether you want to save the changes or not.

## How to Run

- Default Menu: **File** \> **Close All**
- [All Commands](../tools/all_commands): **File** \> **Close**
\> **Close All**
- Toolbar: ![Close All](../../images/exitall.webp)
- Status Bar: None
- Default Shortcut Key: ALT+SHIFT+X
- Default Shortcut Key (Mac): ⌥⌘W

## Plug-in Command ID

```
EEID_EXIT_ALL (4119)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4119);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4119
```
