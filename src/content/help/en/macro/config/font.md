# Font Property (Config Object)

Retrieves the [FontProp object](../font_prop/index).

### \[JavaScript\]

```javascript
obj = object.Font;
```

### \[VBScript\]

```vbscript
Set obj = object.Font
```

## Examples

### \[JavaScript\]

The following example changes the size of the normal font.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
