# GetColumn 方法 (Document 对象)

在 CSV 模式中检索文本列。

### \[JavaScript\]

```javascript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines )
```

## 参数

`iColumn`

指定列的索引（从 1 开始）。

`strDelimiter`

指定分隔符来分隔输出的字符串。 此参数不能为空。

`flags`

指定下列值之一。如果省略，则指定 eeCellIncludeNone。eeCellDontCheckDelimiter 可以与其他标志之一组合使用。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文本不包括两端的双引号和分隔符。 |
| eeCellIncludeQuotes | 返回的文本包括两端的双引号（如果有），但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文本包括两端的双引号和分隔符（如果有）。 |
| eeCellDontCheckDelimiter | 设定该方法不检查每个单元格是否包含分隔符。如果未指定，则任何单元格包含分隔符时该方法都会失败。 |

`yTop`

指定要检索的第一行的行号（从 1 开始）。如果为零或省略，则指定文档的第一行。

`yLines`

指定要检索的最大行数。如果为零或省略，则不指定限制。

## 示例

以下示例检索第一列，并插入一个与第一列长度相同的新列作为第二列。运行此宏之前，CSV文档必须处于活动状态。 由于使用换行符(\\n, Chr(10)) 作为分隔符，我们假定每个单元格不包含换行符。

### \[JavaScript\]

```javascript
s1 = document.GetColumn( 1, "\n", eeCellIncludeNone );
sLines = s1.split("\n");
s2 = "";
nTotal = sLines.length;
for( y = 0; y < nTotal; y++ ) {
count = sLines[y].length;
s2 += count + "\n";
}
x = s2.length;
if( x > 0 ) s2 = s2.substr( 0, x - 1 );
document.InsertColumn( 2, s2, "\n", eeDontQuote );
```

### \[VBScript\]

```vbscript
s1 = document.GetColumn( 1, Chr(10), eeCellIncludeNone )
sLines = Split( s1, Chr(10) )
s2 = ""
For Each s In sLines
count = Len(s)
s2 = s2 & CStr( count ) & Chr(10)
Next
x = Len( s2 )
If x > 0 Then s2 = Left( s2, x - 1 )
document.InsertColumn 2, s2, Chr(10), eeDontQuote
```

## 版本

支持 EmEditor Professional 16.8 或之后的版本。
