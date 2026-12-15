# Paste with Newline Characters command

## Summary

Inserts the contents of the Clipboard with newline characters at the wrap points.

## Description

Pastes the contents of the Clipboard, and inserts newline characters at the wrap points. If the document is not wrapped, this command pastes the contents without inserting newline characters. Before this command, use the [**Copy** command](edit_copy) or the [**Cut** command](edit_cut) to put text on the Clipboard.

This command uses the [**system default encoding**](../../glossary/systemdefaultencoding) if the **Always paste as the system default encoding** check box on the [**General** page](../../dlg/properties/general/index) of the Properties dialog box is checked, or Unicode if not checked.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Paste**
\> **Paste with Newline Characters**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+J
- Default Keyboard Shortcut (Mac): ⌘J

## Plug-in Command ID

```
EEID_PASTE_RETURN (4133)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyNL
```
