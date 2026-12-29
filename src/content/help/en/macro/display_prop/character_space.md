# CharacterSpace Property (DisplayProp Object)

Specifies the space between characters, in pixels. Corresponds to the **Character spacing** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.CharacterSpace;
object.CharacterSpace = n;
```

### \[VBScript\]

```vbscript
n = object.CharacterSpace
object.CharacterSpace = n
```

## Remarks

The value can be from 0 to 30. A value outside this range raises an error.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Display.CharacterSpace = 1;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
