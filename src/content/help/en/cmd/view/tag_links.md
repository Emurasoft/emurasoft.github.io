# Tag Links command

## Summary

Shows hyperlinks to tags.

## Description

Shows hyperlinks to tags. If you **Find in Files** and save the result file, and later open the file again, the hyperlinks in the file disappear. This command allows you to turn on the hyperlinks again.

## How to Run

- Default Menu: **View** \> **Tag Links**
- [All Commands](../tools/all_commands): **View** \> **Tag Links**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_TAG_LINKS (23241)
```

## Macros

### \[JavaScript\]

```javascript
document.HighlightTag = !document.HighlightTag;
```

### \[VBScript\]

```vbscript
document.HighlightTag = Not document.HighlightTag
```
