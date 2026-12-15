# Half-Width command

## Summary

Converts full-width characters to half-width characters.

## Description

Converts all selected full-width characters to half-width characters.
Full-width characters are typically included in Eastern Asian language
fonts.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Half-Width**
- [All Commands](../tools/all_commands): **Convert** \> **Half-Width**
- Toolbar: ![Half-Width](../../images/zen_to_han.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_ZEN_TO_HAN (4151)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthHalfWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthHalfWidth Or eeWidthAllTypes
```

## Remarks

This command also applies the options saved with the **Set Options as Default** button in the [**Half-Width/Full-Width Conversion** dialog box](../../dlg/convert/index). The macro above applies only the flags it passes; to apply those options, add `eeWidthJapaneseYen`, `eeWidthKoreanWon`, `eeWidthRightSingleQuotation`, or `eeWidthRightDoubleQuotation`.
