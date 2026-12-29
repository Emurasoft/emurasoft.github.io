# Italic Property (FontItem Object)

Specifies whether the font is italic.

### \[JavaScript\]

```javascript
b = item.Italic;
item.Italic = b;
```

### \[VBScript\]

```vbscript
b = item.Italic
item.Italic = b
```

## Examples

### \[JavaScript\]

The following example makes sure that the normal font is not italic.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Italic = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
