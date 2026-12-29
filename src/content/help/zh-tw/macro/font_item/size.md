# Size 屬性 (FontItem 物件)

以點數 (pt) 指定字型大小。可以使用半點，例如 10.5。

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

## 範例

### \[JavaScript\]

以下範例會將標準字型放大 2 點。

```javascript
cfg = document.Config;
ft = cfg.Font.DisplayList.Item( eeFontNormal );
ft.Size = ft.Size + 2;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
