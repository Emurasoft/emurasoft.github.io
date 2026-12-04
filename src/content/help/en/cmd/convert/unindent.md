# Decrease Line Indent command

## Summary

Decreases the line indent in the selection.

## Description

Decreases line indent by removing one tab character at the beginning of each line
at the selected area. If multiple lines are selected, this command is equivalent
to the [**Tab Left or Decrease Line Indent** command](../edit/shift_tab).

## How to Run

- Default Menu: **Convert** \> **Decrease Line Indent**
- [All Commands](../tools/all_commands): **Convert** \> **Decrease Line Indent**
- Toolbar: ![Decrease Line Indent](../../images/unindent.webp)
- Status Bar: None
- Default Keyboard Shortcut: SHIFT + TAB

## Plug-in Command ID

```
EEID_UNINDENT (4359)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.UnIndent();
```

### \[VBScript\]

```vbscript
document.selection.UnIndent
```
