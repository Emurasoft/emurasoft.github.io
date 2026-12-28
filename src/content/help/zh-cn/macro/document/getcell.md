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

指定要检索的文本的行号（从 1 开始）。

`iColumn`

指定要检索的文本的列索引（从 1 开始）。

`flags`

指定下列值之一。如果省略，则指定 eeCellIncludeNone。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文本不包括两端的双引号和分隔符。 |
| eeCellIncludeQuotes | 返回的文本包括两端的双引号（如果有），但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文本包括两端的双引号和分隔符（如果有）。 |

## 示例

### \[JavaScript\]

下面的示例显示第 2 行第 1 列的单元格。

```javascript
str = document.GetCell( 2, 1, eeCellIncludeNone );
alert( str );
```

## 版本

支持 EmEditor Professional 14.7 或之后的版本。
