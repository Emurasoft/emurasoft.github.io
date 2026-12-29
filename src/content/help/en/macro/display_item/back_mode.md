# BackMode Property (DisplayItem Object)

Specifies whether the background uses the color of the item, the default color, or no color.

### \[JavaScript\]

```javascript
nMode = item.BackMode;
item.BackMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.BackMode
item.BackMode = nMode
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

The following example makes the background of comments transparent.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).BackMode = 2;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
