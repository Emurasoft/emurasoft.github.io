# Full-Width command

## Summary

Converts half-width characters to full-width characters.

## Description

Converts all selected half-width characters to full-width characters.
Full-width characters are typically included in Eastern Asian language
fonts.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Full-Width**
- [All Commands](../tools/all_commands): **Convert** \> **Full-Width**
- Toolbar: ![Full-Width](../../images/han_to_zen.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_HAN_TO_ZEN (4152)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```

## Remarks

This command also applies the options saved with the **Set Options as Default** button in the [**Half-Width/Full-Width Conversion** dialog box](../../dlg/convert/index). The macro above applies only the flags it passes; to apply those options, add `eeWidthJapaneseYen`, `eeWidthKoreanWon`, `eeWidthRightSingleQuotation`, or `eeWidthRightDoubleQuotation`.
