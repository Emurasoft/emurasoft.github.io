# Color Property (HighlightItem Object)

Specifies the color of the highlight, as one of the numbers below.

### \[JavaScript\]

```javascript
n = item.Color;
item.Color = n;
```

### \[VBScript\]

```vbscript
n = item.Color
item.Color = n
```

## Notes

The value should be one of the following values.

|     |     |
| --- | --- |
| -1 | None |
| 0 to 9 | Highlight (1) to Highlight (10) |
| 10 | Compare - Changed lines |
| 11 | Compare - Changed characters |
| 12 | Compare - Added |
| 13 | Compare - Deleted |
| 14 | Compare - Blank |

## Examples

### \[JavaScript\]

The following example changes the color of the first highlighted word to Highlight (2).

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Color = 1;
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
