# Match Whole Word (Find Toolbar) command
## Summary

Toggles the Match Whole Word button on the Find toolbar.

## Description

Toggles the Match Whole Word button on the Find toolbar. When this command is toggled, searching will return results only when the whole word at the matched location matches the search term.
(e.g., "searches" will not be returned as a match for "search")

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search** \> **Find Toolbar** \> **Match Whole Word**
- Toolbar: ![Match Whole Word](../../images/find_only_word.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_ONLY_WORD (4576)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4576);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4576
```
