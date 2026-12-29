# Style Property (DisplayItem Object)

Specifies the style of the text, such as bold or underline.

### \[JavaScript\]

```javascript
n = item.Style;
item.Style = n;
```

### \[VBScript\]

```vbscript
n = item.Style
item.Style = n
```

## Notes

The nStyle parameter should be one of the following values.

|     |     |
| --- | --- |
| 0 | Normal |
| 1 | Underline |
| 2 | Bold |
| 3 | Italic |
| 4 | Wiggly line |
| 5 | Dotted line |
| 6 | Thick line |

## Examples

### \[JavaScript\]

The following example underlines URLs.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorURL ).Style = 1;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
