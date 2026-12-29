# Name 屬性 (FontItem 物件)

指定字型的名稱，例如 "Consolas"。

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

## 範例

### \[JavaScript\]

以下範例會變更標準字型。

```javascript
cfg = document.Config;
item = cfg.Font.DisplayList.Item( eeFontNormal );
item.Name = "Consolas";
item.Size = 11;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
