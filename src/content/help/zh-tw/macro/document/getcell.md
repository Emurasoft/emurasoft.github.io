# GetCell 方法 (Document 對象)

在 CSV 模式中指定的單元格中檢索文字。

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

指定要檢索的文字的行號。

`iColumn`

指定要檢索的文字的列索引。

`flags`

指定下列值之一。如果省略，將指定 eeCellIncludeNone。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文字不包括加在文字上的雙引號或分隔符。 |
| eeCellIncludeQuotes | 返回的文字可以包括加在文字上的雙引號，但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文字可以包括加在文字上的雙引號以及分隔符。 |

## 版本

支持 EmEditor Professional 14.7 或之後的版本。
