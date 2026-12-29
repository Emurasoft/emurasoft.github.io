# CheckFileChanged Property (FileProp Object)

Specifies what EmEditor does if another program changes an open file. Corresponds to the **Changed by another program** drop-down list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.CheckFileChanged;
object.CheckFileChanged = n;
```

### \[VBScript\]

```vbscript
n = object.CheckFileChanged
object.CheckFileChanged = n
```

## Parameters

`n`

Specifies one of the following values.

|     |     |
| --- | --- |
| 0 | **Ignore** |
| 1 | **Prompt** |
| 2 | **Auto-Reload** |
| 3 | **Keep Locked** |

An error occurs if `n` is not one of the values above.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.CheckFileChanged = 2;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
