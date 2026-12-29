# Item プロパティ (FontList コレクション)

指定したインデックスの [FontItem オブジェクト](../font_item/index) を取得します。

### \[JavaScript\]

```javascript
item = List.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = List.Item( Index )
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として指定します。

インデックスはフォント分類の番号と同じなので、次の定数のいずれかを指定することもできます。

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

## 例

### \[JavaScript\]

次の例では、日本語用のフォントの名前を表示します。

```javascript
alert( document.Config.Font.DisplayList.Item( eeFontJapanese ).Name );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
