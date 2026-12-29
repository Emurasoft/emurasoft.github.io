# FontCategory プロパティ (Document オブジェクト)

フォント分類を取得、または設定します。

### \[JavaScript\]

```javascript
nCategory = document.FontCategory;
document.FontCategory = nCategory;
```

### \[VBScript\]

```vbscript
nCategory = document.FontCategory
document.FontCategory = nCategory
```

## パラメーター

`nCategory`

次の値から選択します。

|     |     |
| --- | --- |
| eeFontCategoryDefault | 標準 |
| eeFontCategoryArabic | アラビア語 |
| eeFontCategoryBaltic | バルト言語 |
| eeFontCategoryCentralEuropean | 中央ヨーロッパ言語 |
| eeFontCategoryChineseSimplified | 簡体字中国語 |
| eeFontCategoryChineseTraditional | 繁体字中国語 |
| eeFontCategoryCyrillic | キリル言語 |
| eeFontCategoryGreek | ギリシャ語 |
| eeFontCategoryHebrew | ヘブライ語 |
| eeFontCategoryJapanese | 日本語 |
| eeFontCategoryKorean | 韓国語 |
| eeFontCategoryThai | タイ語 |
| eeFontCategoryTurkish | トルコ語 |
| eeFontCategoryVietnamese | ベトナム語 |
| eeFontCategoryWesternEuropean | 西ヨーロッパ言語 |
| eeFontCategoryOEM | OEM/DOS |

## 例

### \[JavaScript\]

次の例では、現在の文書で日本語用のフォントを使用します。

```javascript
document.FontCategory = eeFontCategoryJapanese;
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
