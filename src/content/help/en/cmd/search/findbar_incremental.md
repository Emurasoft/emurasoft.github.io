# Incremental Search (Find Toolbar) command
## Summary

Toggles the Incremental Search button on the Find toolbar.

## Description

Toggles the Incremental Search button on the Find toolbar. When Incremental Search is activated, EmEditor will search and highlight results as the user types.

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Find Toolbar** \> **Incremental Search**
- Toolbar: ![Incremental Search](../../images/find_incremental.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_INCREMENTAL (4571)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4571);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4571
```
