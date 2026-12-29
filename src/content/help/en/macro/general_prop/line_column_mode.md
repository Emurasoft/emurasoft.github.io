# LineColumnMode Property (GeneralProp Object)

Specifies how the lines and columns are counted when their numbers are shown. Corresponds to the **Display line and column numbers as** drop-down list box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
nMode = object.LineColumnMode;
object.LineColumnMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.LineColumnMode
object.LineColumnMode = nMode
```

## Parameters

`nMode`

Select from the following values.

|     |     |
| --- | --- |
| eeLineColumnView | Line numbers and column positions are counted as displayed. If a line wraps, the wrapped position is counted. The column position will be restored to one at the wrapped position. A full-width character is counted as two. It can be called a word-processor-like display. |
| eeLineColumnLogicalA | Line numbers and column positions are counted by real logical lines. Lines numbers and column positions do not depend on how lines are wrapped. A full-width character is counted as two columns. A tab character is counted as one character. |
| eeLineColumnLogicalW | Line numbers and column positions are counted by real logical lines. Line numbers and column positions do not depend on how lines are wrapped. A full-width character is counted as one column. A tab character is counted as one character. |
| eeLineColumnTabA | Line numbers and column positions are counted by real logical lines. Line numbers and column positions do not depend on how lines are wrapped. A full-width character is counted as two columns. A tab character is counted as if it were replaced by spaces. |

## Remarks

An error occurs if `nMode` is not one of the values above.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.LineColumnMode = eeLineColumnLogicalW;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
