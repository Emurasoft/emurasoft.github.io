# Paste in Quotes and Newline Characters command
## Summary

Inserts the contents of the Clipboard with the quote character at the start of each line and newline characters at the wrap points.

## Description

Pastes the Clipboard contents at the cursor position, with the quote character at the start of each line. The quote character can be set in the **Quote character** text box on the [**General** page](../../dlg/properties/general/index) of the Properties dialog box. This command also inserts newline characters at the wrap points. If the document is not wrapped, this command pastes the contents without inserting newline characters. Before this command, use the [**Copy** command](edit_copy) or the [**Cut** command](edit_cut) to put text on the Clipboard.

This command uses the [**system default encoding**](../../glossary/systemdefaultencoding) if the **Always paste as the system default encoding** check box on the [**General** page](../../dlg/properties/general/index) of the Properties dialog box is checked, or Unicode if not checked.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Paste** \> **Paste in Quotes and Newline Characters**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_PASTE_PREFIX_RETURN (4134)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyQuotes | eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyQuotes Or eeCopyNL
```
