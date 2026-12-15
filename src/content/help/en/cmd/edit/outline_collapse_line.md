# Collapse Line command

## Summary

Collapses the current line while outlining is displayed.

## Description

While the outlining is displayed, this command collapses the current line. It is the same effect as clicking the "-" button at the
left side of a text line. The outline guide must be displayed (see the [**Outline Guide** command](../view/outline_guide)).

## How to Run

- Default Menu: **Edit** \> **Outlining** \> **Collapse Line**
- [All Commands](../tools/all_commands): **Edit** \> **Outlining** \> **Collapse Line**
- Toolbar: ![Collapse Line](../../images/outline_collapse_line.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_OUTLINE_COLLAPSE_LINE (4413)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4413);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4413
```
