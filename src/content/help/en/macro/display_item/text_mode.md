# TextMode Property (DisplayItem Object)

Specifies whether the text uses the color of the item, the default color, or no color of its own.

### \[JavaScript\]

```javascript
nMode = item.TextMode;
item.TextMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.TextMode
item.TextMode = nMode
```

## Notes

The nMode parameter should be one of the following values.

|     |     |
| --- | --- |
| 0 | Custom |
| 1 | Default |
| 2 | Transparent |

## Examples

### \[JavaScript\]

The following example makes the selected text keep the colors that it had before the selection.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorSelection ).TextMode = 2;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
