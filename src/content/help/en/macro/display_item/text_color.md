# TextColor Property (DisplayItem Object)

Specifies the text color of the object.

### \[JavaScript\]

```javascript
rgb = item.TextColor;
item.TextColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.TextColor
item.TextColor = rgb
```

## Notes

The value must be an RGB value from 0 to 0xFFFFFF. Setting this property sets the [TextMode](text_mode) to 0 (Custom). If the [TextMode](text_mode) is 1 (Default) or 2 (Transparent), this property returns the system window text color.

## Version

Supported on EmEditor Professional Version 7.00 or later.
