# SetColumn 方法 (Document 對象)

在 CSV 模式下設定文字欄。

### \[JavaScript\]

```javascript
document.SetColumn( iColumn, strInsert, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
document.SetColumn iColumn, strInsert, strDelimiter, flags, yTop, yLines
```

## 參數

`iColumn`

指定欄的索引（從 1 開始）。

`strInsert`

指定要設定的字串。字串可以用在 strDelimiter 指定的分隔符分隔開。

`strDelimiter`

指定用於 strInsert 中分隔字串的分隔符。如果空著或省略該參數，同樣的字串會用於欄中的每一個儲存格上。

`flags`

指定下列值之一。如果省略，將指定 eeAutoQuote。

|     |     |
| --- | --- |
| eeAutoQuote | 檢查字串是否包含分隔符、換行符號或引號，必要時對這些字元進行逸出並加上引號。 |
| eeDontQuote | 不做上述過程。 |
| eeAlwaysQuote | 總是添加引號。 |

`yTop`

指定要設定的第一行的行號（從 1 開始）。如果為零或省略，則指定文件的第一行。

`yLines`

指定要設定的最大行數。如果為零或省略，則不指定限制。

## 範例

下面的範例會在第三欄的左邊插入一個空欄，並合併第一欄和第二欄的內容作為插入的這個欄的內容。在執行這個巨集之前，CSV 文件必須是使用中的文件。由於換行符號 (\\n, Chr(10)) 被當作分隔符，我們假設每個儲存格不包含換行符號。

### \[JavaScript\]

```javascript
document.InsertColumn( 3 );
nLines = document.GetLines() - 1;
s3 = "";
for( y = 1; y <= nLines; y++ ) {
	if( y != 1 ) {
		s3 += "\n";
	}
	s1 = document.GetCell( y, 1, eeCellIncludeNone );
	s2 = document.GetCell( y, 2, eeCellIncludeNone );
	s3 += s1 + " " + s2;
}
document.SetColumn( 3, s3, "\n", eeAutoQuote );
```

### \[VBScript\]

```vbscript
document.InsertColumn 3
nLines = document.GetLines() - 1
s3 = ""
For y = 1 To nLines
	If y <> 1 Then s3 = s3 + Chr(10)
	s1 = document.GetCell( y, 1, eeCellIncludeNone )
	s2 = document.GetCell( y, 2, eeCellIncludeNone )
	s3 = s3 + s1 + " " + s2
Next
document.SetColumn 3, s3, Chr(10), eeAutoQuote
```

## 版本

支援 EmEditor Professional 16.7 或之後的版本。
