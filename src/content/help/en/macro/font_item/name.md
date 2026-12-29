# Name Property (FontItem Object)

Specifies the name of the font, such as "Consolas".

### \[JavaScript\]

```javascript
s = item.Name;
item.Name = s;
```

### \[VBScript\]

```vbscript
s = item.Name
item.Name = s
```

## Examples

### \[JavaScript\]

The following example changes the normal font.

```javascript
cfg = document.Config;
item = cfg.Font.DisplayList.Item( eeFontNormal );
item.Name = "Consolas";
item.Size = 11;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
