# Count Marker Matches command

## Summary

Counts matches for all markers in the current document.

## Description

Counts matches of all markers in the current document. The match counts are displayed on the markers toolbar. This command is unavailable if no markers are defined or if the document has 5,242,880 lines or more.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **View** \> **Markers**
\> **Count Matches**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_MARKER_COUNT_MATCHES (4042)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4042);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4042
```
