# GetCell Method (Document Object)

Retrieves the text on the specified cell in a CSV mode.

### \[JavaScript\]

```javascript
str = document.GetCell( yLine, iColumn, flags );
```

### \[VBScript\]

```vbscript
str = document.GetCell( yLine, iColumn, flags )
```

## Parameters

`yLine`

Specifies the one-based line number of the text to retrieve.

`iColumn`

Specifies the one-based index of the column of the text to retrieve.

`flags`

Specifies one of the following values. If omitted, eeCellIncludeNone is specified.

|     |     |
| --- | --- |
| eeCellIncludeNone | The returned text does not include the surrounding double-quotes or delimiters. |
| eeCellIncludeQuotes | The returned text includes the surrounding double-quotes, if any, but no delimiters. |
| eeCellIncludeQuotesAndDelimiter | The returned text includes the surrounding double-quotes and the delimiter, if any. |

## Examples

### \[JavaScript\]

The following example displays the cell of line 2 and column 1.

```javascript
str = document.GetCell( 2, 1, eeCellIncludeNone );
alert( str );
```

## Version

Supported on EmEditor Professional Version 14.7 or later.
