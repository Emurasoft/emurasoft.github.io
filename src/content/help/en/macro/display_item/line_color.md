# LineColor Property (DisplayItem Object)

Specifies the color of the underline as an RGB value, from 0 to 0xFFFFFF.

### \[JavaScript\]

```javascript
rgb = item.LineColor;
item.LineColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.LineColor
item.LineColor = rgb
```

## Notes

The value must be an RGB value from 0 to 0xFFFFFF.

Red is in the lowest byte, green in the next, and blue in the highest: `red | ( green << 8 ) | ( blue << 16 )`. For example, pure red is 0x0000FF.

## Version

Supported on EmEditor Professional Version 19.1 or later.
