# InsertColumn Method (Document Object)

Inserts a column of text in CSV mode.

### \[JavaScript\]

```javascript
document.InsertColumn( iColumn, strInsert, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
document.InsertColumn iColumn, strInsert, strDelimiter, flags, yTop, yLines
```

## Parameters

`iColumn`

Specifies the one-based index of the column.

`strInsert`

Specifies the string to insert. The string can be separated by the delimiter specified in strDelimiter. If this is omitted, an empty string is used.

`strDelimiter`

Specifies the delimiter to separate the string specified in strInsert. If this is empty or omitted, the same string is used for every cell in the column.

`flags`

Specifies one of the following values. If omitted, eeAutoQuote is specified.

|     |     |
| --- | --- |
| eeAutoQuote | Checks whether the string contains delimiters, newlines, or quotes, and escapes those characters and adds quotes if necessary. |
| eeDontQuote | Does not perform the above process. |
| eeAlwaysQuote | Always adds quotes. |

`yTop`

Specifies the one-based line number of the first line to insert. If this is zero or omitted, the first line is specified.

`yLines`

Specifies the maximum number of lines to insert. If this is zero or omitted, no limit is specified.

## Examples

The following example inserts an empty column on the left side of the third column, combines the first and second columns, and sets the result as the third column. A CSV document must be active before this macro is run. Since a linefeed (\\n, Chr(10)) is used as a delimiter, we assume that each cell does not contain a linefeed.

### \[JavaScript\]

```javascript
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
document.InsertColumn( 3, s3, "\n", eeAutoQuote );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines() - 1
s3 = ""
For y = 1 To nLines
	If y <> 1 Then s3 = s3 + Chr(10)
	s1 = document.GetCell( y, 1, eeCellIncludeNone )
	s2 = document.GetCell( y, 2, eeCellIncludeNone )
	s3 = s3 + s1 + " " + s2
Next
document.InsertColumn 3, s3, Chr(10), eeAutoQuote
```

## Version

Supported on EmEditor Professional Version 16.7 or later.
