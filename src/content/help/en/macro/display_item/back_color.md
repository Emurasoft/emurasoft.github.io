# BackColor Property (DisplayItem Object)

Specifies the background color of the object.

### \[JavaScript\]

```javascript
rgb = item.BackColor;
item.BackColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.BackColor
item.BackColor = rgb
```

## Notes

The value must be an RGB value from 0 to 0xFFFFFF. Setting this property sets the [BackMode](back_mode) to 0 (Custom). If the [BackMode](back_mode) is 1 (Default) or 2 (Transparent), this property returns the system window background color.

## Version

Supported on EmEditor Professional Version 7.00 or later.
