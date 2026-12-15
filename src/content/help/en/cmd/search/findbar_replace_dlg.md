# Replace >> (Find Toolbar) command
## Summary

Toggles the Replace >> button on the Find toolbar.

## Description

Toggles the Replace >> button on the Find toolbar. This switches the Find toolbar between Find mode and Replace mode. In Replace mode, the Find toolbar shows the Replace box and the **Replace Next** and **Replace All** buttons.

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Find Toolbar** \> **Replace >>**
- Toolbar: ![Replace dialog](../../images/find_replace_dlg.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_REPLACE_DLG (4579)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4579);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4579
```
