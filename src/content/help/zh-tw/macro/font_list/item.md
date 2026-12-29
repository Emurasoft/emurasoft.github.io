# Item 屬性 (FontList 集合)

為指定的索引檢索 [FontItem 物件](../font_item/index)。

### \[JavaScript\]

```javascript
item = List.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = List.Item( Index )
```

## 參數

`Index`

把項目的索引指定為以 1 為基準的整數。

索引也是字型類別的編號，因此您可以指定下列常數之一：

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

## 範例

### \[JavaScript\]

以下範例會顯示用於日文的字型名稱。

```javascript
alert( document.Config.Font.DisplayList.Item( eeFontJapanese ).Name );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
