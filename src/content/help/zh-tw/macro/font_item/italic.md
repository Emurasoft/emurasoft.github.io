# Italic 屬性 (FontItem 物件)

指定字型是否為斜體。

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

## 範例

### \[JavaScript\]

以下範例會將標準字型設定為非斜體。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Italic = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
