# Clear Find Highlight command

## Summary

Clears highlighting for search terms.

## Description

Erases all highlights for previously run search strings present on the current
document.

## How to Run

- Default Menu: **Search** \> **Clear Find Highlight**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Clear Find Highlight**
- Toolbar:
![Clear Find Highlight](../../images/erasefindhilite.webp)
- Status Bar: None
- Default Shortcut Key: ALT+F3

## Plug-in Command ID

```
EEID_ERASE_FIND_HILITE (4206)
```

## Macros

### \[JavaScript\]

```javascript
document.HighlightFind=false;
```

### \[VBScript\]

```vbscript
document.HighlightFind=false
```
