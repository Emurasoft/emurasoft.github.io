# Flags 屬性 (Filter 物件)

指定下列值的組合。

|     |     |
| --- | --- |
| eeFindLogicalOr | 如果篩選有多個層級，則指定與上一個層級的邏輯或 (logical OR) 運算。 |
| eeFindNegative | 顯示篩選工具列並排除與指定字串符合的行。 |
| eeFindReplaceCase | 大小寫需符合。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整個單字需符合。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 合用。 |
| eeFindWholeString | 符合整個字串。 |

### \[JavaScript\]

```javascript
flags = item.Flags;
item.Flags = flags;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 範例

### \[JavaScript\]

以下範例會讓第一個篩選隱藏符合的行，而不是顯示這些行。

```javascript
fs = document.filters;
fs.Item( 1 ).Flags = fs.Item( 1 ).Flags | eeFindNegative;
document.filters = fs;
```

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
