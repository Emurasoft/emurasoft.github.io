# GetColumn 方法 (Document 物件)

在 CSV 模式中檢索文字欄。

### \[JavaScript\]

```javascript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines )
```

## 參數

`iColumn`

指定欄的索引（從 1 開始）。

`strDelimiter`

指定分隔符來分隔輸出的字串。 此參數不能為空。

`flags`

指定下列值之一。如果省略，將指定 eeCellIncludeNone。eeCellDontCheckDelimiter 可以與其他旗標之一組合使用。

|     |     |
| --- | --- |
| eeCellIncludeNone | 返回的文字不包括兩端的雙引號和分隔符。 |
| eeCellIncludeQuotes | 返回的文字包括兩端的雙引號（如果有），但不包括分隔符。 |
| eeCellIncludeQuotesAndDelimiter | 返回的文字包括兩端的雙引號和分隔符（如果有）。 |
| eeCellDontCheckDelimiter | 指定該方法不檢查每個儲存格是否包含分隔符。如果未指定，則當任何儲存格包含分隔符時，該方法會失敗。 |

`yTop`

指定要檢索的第一行的行號（從 1 開始）。如果為零或省略，則指定文件的第一行。

`yLines`

指定要檢索的最大行數。如果為零或省略，則不指定限制。

## 範例

以下範例檢索第一欄，並插入一個與第一欄長度相同的新欄作為第二欄。執行此巨集之前，CSV 文件必須是使用中的文件。 由於使用換行符號(\\n, Chr(10)) 作為分隔符，我們假定每個儲存格不包含換行符。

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

支援 EmEditor Professional 16.8 或之後的版本。
