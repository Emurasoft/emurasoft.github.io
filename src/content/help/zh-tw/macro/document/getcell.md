# GetCell 方法 (Document 物件)

在 CSV 模式中指定的儲存格中檢索文字。

### \[JavaScript\]

```javascript
str = document.GetCell( yLine, iColumn, flags );
```

### \[VBScript\]

```vbscript
str = document.GetCell( yLine, iColumn, flags )
```

## 參數

`yLine`

指定要檢索的文字的行號（從 1 開始）。

`iColumn`

指定要檢索的文字的欄索引（從 1 開始）。

`flags`

指定下列值之一。如果省略，將指定 eeCellIncludeNone。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文字不包括兩端的雙引號和分隔符。 |
| eeCellIncludeQuotes | 返回的文字包括兩端的雙引號（如果有），但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文字包括兩端的雙引號和分隔符（如果有）。 |

## 範例

### \[JavaScript\]

以下範例會顯示第 2 行第 1 欄的儲存格。

```javascript
str = document.GetCell( 2, 1, eeCellIncludeNone );
alert( str );
```

## 版本

支援 EmEditor Professional 14.7 或之後的版本。
