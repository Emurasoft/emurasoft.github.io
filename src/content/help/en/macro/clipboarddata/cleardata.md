# clearData Method (clipboardData Object)

Removes a data format, or all available formats, from the Clipboard.

### \[JavaScript\]

```javascript
clipboardData.clearData( [ sDataFormat, [ iPos ] ] );
```

### \[VBScript\]

```vbscript
clipboardData.clearData [ sDataFormat, [ iPos ] ]
```

## Parameters

`sDataFormat`

Optional. String that specifies one of the following data format values. If omitted, all available formats will be removed.

|     |     |
| --- | --- |
| Text | Removes all formats including text. |
| LineText | Removes the line text format. |
| BoxText | Removes the box text format. |

`iPos`

Optional. Specifies the position in the Clipboard history if you want to remove older clipboard data. If this is zero or omitted, the current data is removed. An error is raised if no data exists at this position.

## Examples

### \[JavaScript\]

```javascript
clipboardData.clearData();
```

### \[VBScript\]

```vbscript
clipboardData.clearData
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
