# Count Matches (Find Toolbar) command
## Summary

Toggles the Count Matches button on the Find toolbar.

## Description

Toggles the Count Matches button on the Find toolbar. When this command is toggled, EmEditor will display the number of matches found for the specified string.

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search**
\> **Find Toolbar** \> **Count Matches**
- Toolbar: ![Count Matches](../../images/find_count.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_COUNT (4578)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4578);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4578
```
