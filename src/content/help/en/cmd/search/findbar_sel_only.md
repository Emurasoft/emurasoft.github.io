# In the Selection Only (Find Toolbar) command
## Summary

Toggles the In the Selection Only button on the Find toolbar.

## Description

Toggles the In the Selection Only button on the Find toolbar. When this command is toggled, using the **Find** function will only search within the selected area.

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Find Toolbar** \> **In the Selection Only**
- Toolbar: ![In the Selection Only](../../images/find_sel_only.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_SEL_ONLY (4580)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4580);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4580
```
