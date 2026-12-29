# Bold Property (FontItem Object)

Specifies whether the font is bold.

### \[JavaScript\]

```javascript
b = item.Bold;
item.Bold = b;
```

### \[VBScript\]

```vbscript
b = item.Bold
item.Bold = b
```

## Examples

### \[JavaScript\]

The following example makes the normal font bold.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Bold = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
