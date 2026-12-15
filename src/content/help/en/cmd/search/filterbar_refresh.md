# Refresh (Filter Toolbar) command

## Summary

Refreshes the document using the current filter settings.

## Description

Refreshes the document with the current filter settings.

This command works only while the Filter toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Filter Toolbar** \> **Refresh**
- Toolbar: ![Refresh filter](../../images/refresh.webp) (Filter toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILTERBAR_REFRESH (3905)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3905);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3905
```
