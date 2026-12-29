# TextColor Property (DisplayItem Object)

Specifies the color of the text as an RGB value, from 0 to 0xFFFFFF.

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

Red is in the lowest byte, green in the next, and blue in the highest: `red | ( green << 8 ) | ( blue << 16 )`. For example, pure red is 0x0000FF.

## Examples

### \[JavaScript\]

The following example changes the color of comments to green.

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorComment );
item.TextColor = 0 | ( 128 << 8 ) | ( 0 << 16 );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
