# Decrease Line Indent command

## Summary

Decreases the line indent in the selection.

## Description

Decreases line indent by removing one tab character, or the spaces up to the tab width, at the beginning of each line
at the selected area. If there is no selection, this command decreases the indent of the current line. This command is not available in CSV cell selection mode. If multiple lines are selected, this command is equivalent
to the [**Tab Left or Decrease Line Indent** command](../edit/shift_tab).

## How to Run

- Default Menu: **Convert** \> **Decrease Line Indent**
- [All Commands](../tools/all_commands): **Convert** \> **Decrease Line Indent**
- Toolbar: ![Decrease Line Indent](../../images/unindent.webp)
- Status Bar: None
- Default Keyboard Shortcut: SHIFT + TAB
- Default Keyboard Shortcut (Mac): ⌘[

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
