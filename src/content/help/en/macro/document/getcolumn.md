# GetColumn Method (Document Object)

Retrieves a column of text in CSV mode.

### \[JavaScript\]

```javascript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines )
```

## Parameters

`iColumn`

Specifies the one-based index of the column.

`strDelimiter`

Specifies the delimiter to separate the string for the output. This parameter cannot be empty.

`flags`

Specifies one of the following values. If omitted, eeCellIncludeNone is specified. eeCellDontCheckDelimiter can be combined with one of the other flags.

|     |     |
| --- | --- |
| eeCellIncludeNone | The returned text does not include the surrounding double-quotes or delimiters. |
| eeCellIncludeQuotes | The returned text includes the surrounding double-quotes, if any, but no delimiters. |
| eeCellIncludeQuotesAndDelimiter | The returned text includes the surrounding double-quotes and the delimiter, if any. |
| eeCellDontCheckDelimiter | Specifies that the method should not check whether each cell contains the delimiter. If this is not specified, the method fails if any cell contains the delimiter. |

`yTop`

Specifies the one-based line number of the first line to retrieve. If this is zero or omitted, the first line is specified.

`yLines`

Specifies the maximum number of lines to retrieve. If this is zero or omitted, no limit is specified.

## Examples

The following example retrieves the first column, and inserts a new column with the length of each cell as the second column. A CSV document must be active before this macro is run. Since a linefeed (\\n, Chr(10)) is used as a delimiter, we assume that each cell does not contain a linefeed.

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

## Version

Supported on EmEditor Professional Version 16.8 or later.
