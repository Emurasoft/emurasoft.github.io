# WrapMode Property (GeneralProp Object)

Specifies whether and where long lines wrap. Corresponds to the **Wrap by** drop-down list box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
nMode = object.WrapMode;
object.WrapMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.WrapMode
object.WrapMode = nMode
```

## Parameters

`nMode`

Select from the following values.

|     |     |
| --- | --- |
| eeWrapNone | Does not wrap lines. |
| eeWrapByChar | Wraps by a specified length of characters (in bytes). The length of characters can be specified at [**Normal line margin** text box](../../dlg/properties/general/index) or [**Quoted line margin** text box](../../dlg/properties/general/index). |
| eeWrapByWindow | Wraps according to the window width. If the window resizes, the wrapped position will resize. |
| eeWrapByPage | Wraps according to the printed page width. |

## Remarks

An error occurs if `nMode` is not one of the values above.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.WrapMode = eeWrapByWindow;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
