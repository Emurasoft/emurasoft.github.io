# Enabled 屬性 (NoWrapItem 物件)

指定是否讓此單字保持在同一行。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 範例

### \[JavaScript\]

以下範例會新增單字，然後將其關閉。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Item( "New York" ).Enabled = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
