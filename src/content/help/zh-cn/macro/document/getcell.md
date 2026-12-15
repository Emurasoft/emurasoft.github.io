# GetCell 方法 (Document 对象)

在 CSV 模式中指定的单元格中检索文本。

### \[JavaScript\]

```javascript
str = document.GetCell( yLine, iColumn, flags );
```

### \[VBScript\]

```vbscript
str = document.GetCell( yLine, iColumn, flags )
```

## 参数

`yLine`

指定要检索的文本的行号。

`iColumn`

指定要检索的文本的列索引。

`flags`

指定下列值之一。如果省略，则指定 eeCellIncludeNone。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文本不包括加在文本上的双引号或分隔符。 |
| eeCellIncludeQuotes | 返回的文本可以包括加在文本上的双引号，但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文本可以包括加在文本上的双引号以及分隔符。 |

## 版本

支持 EmEditor Professional 14.7 或之后的版本。
