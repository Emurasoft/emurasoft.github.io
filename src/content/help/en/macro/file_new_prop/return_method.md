# ReturnMethod Property (FileNewProp Object)

Corresponds to the **Return**
**Method drop-down** list box in the
[**New File Details** dialog box](../../dlg/properties/file/new_details/index).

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
| eeCrAndLf | CR+LF |
| eeCrOnly | CR only |
| eeLfOnly | LF only |

An error occurs if `n` is not one of the values above.

## Version

Supported on EmEditor Professional Version 7.00 or later.
