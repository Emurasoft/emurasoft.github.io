# ReturnMethod Property (FileNewProp Object)

Specifies the newline character of new files. Corresponds to the **Newline character** drop-down list box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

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

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.ReturnMethod = eeLfOnly;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
