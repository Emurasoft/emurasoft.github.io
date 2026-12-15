# Increase Line Indent command

## Summary

Increases the line indent in the selection.

## Description

Inserts a tab character, or spaces if the **Insert spaces for tabs** check box is selected in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index), at the beginning of each line at the selected area. If there is no selection, this command indents the current line. This command is not available in CSV cell selection mode. If
multiple lines are selected, this command is equivalent to the
[**Tab or Increase Line Indent** command](../edit/tab).

## How to Run

- Default Menu: **Convert** \> **Increase Line Indent**
- [All Commands](../tools/all_commands): **Convert** \> **Increase Line Indent**
- Toolbar: ![Increase Line Indent](../../images/indent.webp)
- Status Bar: None
- Default Keyboard Shortcut: None
- Default Keyboard Shortcut (Mac): ⌘]

## Plug-in Command ID

```
EEID_INDENT (4358)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Indent();
```

### \[VBScript\]

```vbscript
document.selection.Indent
```
