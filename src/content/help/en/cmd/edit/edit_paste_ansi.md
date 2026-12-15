# Paste as System Default Encoding command

## Summary

Pastes the contents of the Clipboard using the [system default encoding](../../glossary/systemdefaultencoding).

## Description

Pastes the Clipboard contents at the cursor position using the
[**system default encoding**](../../glossary/systemdefaultencoding). Before this command, use the
[**Copy** command](edit_copy) or the
[**Cut** command](edit_cut) to put text on the Clipboard.
This command is equivalent to the [**Paste** command](edit_paste) if the
**Always paste as the system default encoding** check box
is checked on the [**General** page](../../dlg/properties/general/index) of the Properties dialog box.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Paste**
\> **Paste as System Default Encoding**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: ALT+CTRL+V
- Default Keyboard Shortcut (Mac): None

## Plug-in Command ID

```
EEID_EDIT_PASTE_ANSI (4262)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopySystemDefault);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopySystemDefault
```
