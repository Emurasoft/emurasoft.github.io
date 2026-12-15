# Find Next Warning Character/Unicode command

## Summary

Finds the next warning or Unicode character that cannot be converted to the selected encoding.

## Description

Finds the next warning character or Unicode character that cannot be converted to the current encoding of the
document (the encoding displayed in the status bar), and selects it. Warning characters are the characters specified on the
[**Character Check** page](../../dlg/properties/char_check/index) of the configuration properties. If the Unicode characters
that cannot be converted are not highlighted, this command highlights them in the color specified for
**Unicode characters** in the **Specify a part** list box on the
[**Display** page](../../dlg/properties/display/index) of
the configuration properties. Warning characters are highlighted in the color specified for **Warning characters**.

If saving a document is canceled because the document contains characters that will be lost in the selected
encoding, EmEditor selects the first such character and highlights the characters that the selected encoding cannot save.
Use the [**Clear Unicode Highlight** command](erase_unicode_hilite) to clear the highlight.

## How to Run

- Default Menu: **Search** \> **Find Next Warning Character/Unicode**
- [All Commands](../tools/all_commands): **Search** \> **Unicode** \> **Find Next Warning Character/Unicode**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: F9
- Default Shortcut Key (Mac): F9

## Plug-in Command ID

```
EEID_FIND_NEXT_UNICODE (4375)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4375);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4375
```
