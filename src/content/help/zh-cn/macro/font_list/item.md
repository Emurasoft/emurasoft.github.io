# Item 属性 (FontList 集合)

为指定的索引检索 [FontItem 对象](../font_item/index)。

### \[JavaScript\]

```javascript
item = List.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = List.Item( Index )
```

## 参数

`Index`

把项目的索引指定为以 1 为基准的整数。

索引也是字体类别的编号，因此可以指定下列常数之一：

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

## 示例

### \[JavaScript\]

下面的示例显示日语字体的名称。

```javascript
alert( document.Config.Font.DisplayList.Item( eeFontJapanese ).Name );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
