# ReturnMethod Property (FileSaveProp Object)

Corresponds to the **Newline character** drop-down list box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
n = object.ReturnMethod;
object.ReturnMethod = n;
```

### \[VBScript\]

```vbscript
n = object.ReturnMethod
object.ReturnMethod = n
```

## Parameters

`n`

Specifies one of the following values.

|     |     |
| --- | --- |
| 0 | No change (keeps the newline of each line) |
| 1 | CR+LF |
| 2 | CR only |
| 3 | LF only |

An error occurs if `n` is not one of the values above. Note that these values are different from the eeCrAndLf, eeCrOnly, and eeLfOnly constants.

## Version

Supported on EmEditor Professional Version 7.00 or later.
