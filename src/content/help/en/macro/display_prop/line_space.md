# LineSpace Property (DisplayProp Object)

Specifies the space between lines, in tenths of the height of a line. Corresponds to the **Line spacing** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.LineSpace;
object.LineSpace = n;
```

### \[VBScript\]

```vbscript
n = object.LineSpace
object.LineSpace = n
```

## Remarks

The value can be from -2 to 30. A value outside this range raises an error.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 2;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
