# Item Property (FontList Collection)

Retrieves the [FontItem object](../font_item/index) for the specified index.

### \[JavaScript\]

```javascript
item = List.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = List.Item( Index )
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer.

The index is also the number of a font category, so you can specify one of these constants:

|     |     |
| --- | --- |
| eeFontNormal | 1 |
| eeFontArabic | 2 |
| eeFontBaltic | 3 |
| eeFontCentralEuropean | 4 |
| eeFontSimplifiedChinese | 5 |
| eeFontTraditionalChinese | 6 |
| eeFontCyrillic | 7 |
| eeFontGreek | 8 |
| eeFontHebrew | 9 |
| eeFontJapanese | 10 |
| eeFontKorean | 11 |
| eeFontThai | 12 |
| eeFontTurkish | 13 |
| eeFontVietnamese | 14 |
| eeFontWesternEuropean | 15 |
| eeFontOem | 16 |

## Examples

### \[JavaScript\]

The following example displays the name of the font for Japanese.

```javascript
alert( document.Config.Font.DisplayList.Item( eeFontJapanese ).Name );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
