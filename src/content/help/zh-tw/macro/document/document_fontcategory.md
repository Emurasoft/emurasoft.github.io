# FontCategory 屬性 (Document 物件)

檢索或設定目前字型類別。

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

## 參數

`nCategory`

從下列值中選擇。

|     |     |
| --- | --- |
| eeFontCategoryDefault | 標準 |
| eeFontCategoryArabic | 阿拉伯文 |
| eeFontCategoryBaltic | 波羅的海文 |
| eeFontCategoryCentralEuropean | 中歐文 |
| eeFontCategoryChineseSimplified | 簡體中文 |
| eeFontCategoryChineseTraditional | 繁體中文 |
| eeFontCategoryCyrillic | 西里爾文 |
| eeFontCategoryGreek | 希臘文 |
| eeFontCategoryHebrew | 希伯來文 |
| eeFontCategoryJapanese | 日文 |
| eeFontCategoryKorean | 韓文 |
| eeFontCategoryThai | 泰文 |
| eeFontCategoryTurkish | 土耳其文 |
| eeFontCategoryVietnamese | 越南文 |
| eeFontCategoryWesternEuropean | 西歐文 |
| eeFontCategoryOEM | OEM/DOS |

## 範例

### \[JavaScript\]

以下範例會在目前的文件中使用日文的字型。

```javascript
document.FontCategory = eeFontCategoryJapanese;
```

## 版本

支援 EmEditor 4.00 或之後的版本。
