# setData Method (clipboardData Object)

Assigns data in a specified format to the Clipboard.

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos )
```

## Parameters

`sDataFormat`

String that specifies one or more of the following data format values.

|     |     |
| --- | --- |
| Text | Specifies the text format. |
| LineText | Specifies the line text format. |
| BoxText | Specifies the box text format. |
| Cell | Specifies the cell format. |

`sData`

Specifies text data as string.

`iPos`

Optional. Specifies the position in the Clipboard history if you want to set older clipboard data. The data is inserted at this position, and older data move to the next positions. If this is zero or omitted, the data becomes the current data.

## Examples

### \[JavaScript\]

```javascript
clipboardData.setData("Text", "Hello!");
```

### \[VBScript\]

```vbscript
clipboardData.setData "Text", "Hello!"
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
