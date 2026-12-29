# BackColor Property (DisplayItem Object)

Specifies the background color as an RGB value, from 0 to 0xFFFFFF.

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

Red is in the lowest byte, green in the next, and blue in the highest: `red | ( green << 8 ) | ( blue << 16 )`. For example, pure red is 0x0000FF.

## Examples

### \[JavaScript\]

The following example changes the background color of the current line to light yellow.

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorCurrentLine );
item.BackColor = 255 | ( 255 << 8 ) | ( 224 << 16 );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
