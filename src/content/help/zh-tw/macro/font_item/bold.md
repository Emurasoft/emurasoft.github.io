# Bold 屬性 (FontItem 物件)

指定字型是否為粗體。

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

## 範例

### \[JavaScript\]

以下範例會將標準字型設定為粗體。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Bold = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
