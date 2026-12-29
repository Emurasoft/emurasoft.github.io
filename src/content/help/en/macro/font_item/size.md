# Size Property (FontItem Object)

Specifies the size of the font in points. Half points, such as 10.5, are allowed.

### \[JavaScript\]

```javascript
n = item.Size;
item.Size = n;
```

### \[VBScript\]

```vbscript
n = item.Size
item.Size = n
```

## Examples

### \[JavaScript\]

The following example makes the normal font 2 points larger.

```javascript
cfg = document.Config;
ft = cfg.Font.DisplayList.Item( eeFontNormal );
ft.Size = ft.Size + 2;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
