# InsertFromFile Method (Selection Object)

Inserts the contents of the specified file at the cursor position.

### \[JavaScript\]

```javascript
document.selection.InsertFromFile( strFileName, nEncoding, nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertFromFile strFileName, nEncoding, nFlags
```

## Parameters

`strFileName`

Specifies the full path and name of the file to be opened.

`nEncoding`

Select from the [Encoding Constants](../const/const_encoding), or specify any code page used in the Windows Operating System.

`nFlags`

Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeOpenDetectUnicode | Detects Unicode signature (BOM). |
| eeOpenDetectUTF8 | Detects UTF-8. |
| eeOpenDetectCharset | Detects HTML/XML Charset. |
| eeOpenDetectAll | Detects all encodings. |

## Examples

### \[JavaScript\]

The following example inserts the text of a file at the cursor.

```javascript
document.selection.InsertFromFile( "C:\\Test\\file.txt", eeEncodingUTF8, 0 );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
