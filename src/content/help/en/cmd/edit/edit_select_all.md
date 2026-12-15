# Select All command

## Summary

Selects all text.

## Description

Selects all characters in the current document. In the cell selection mode of a CSV document, this command selects all cells. If heading lines or heading columns are set, the first Select All leaves them out, and a second Select All selects them too.

## How to Run

- Default Menu: **Edit** \> **Select All**
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection**
\> **Select All**
- Toolbar: ![Select All](../../images/edit_select_all.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+A
- Default Keyboard Shortcut (Mac): ⌘A

## Plug-in Command ID

```
EEID_EDIT_SELECT_ALL (4136)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```
