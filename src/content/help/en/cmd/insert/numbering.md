# Numbering command

## Summary

Inserts numbering at the cursor position or in a vertical selection.

## Description

Inserts numbering at the cursor position, in each line of a selection, in each of multiple selections, or in the selected cells in CSV mode. The [**Insert Numbering** dialog box](../../dlg/insert_numbering/index)
will be displayed upon executing this command, where you can specify numbers to be inserted.

## How to Run

- Default Menu: **Insert** \> **Numbering**
- [All Commands](../tools/all_commands): **Insert** \> **Numbering**
- Toolbar: ![Numbering](../../images/numbering.webp)
- Status Bar: None
- Default Keyboard Shortcut: ALT+N
- Default Keyboard Shortcut (Mac): ⌥⌘N

## Plug-in Command ID

```
EEID_NUMBERING (4558)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4558);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4558
```
