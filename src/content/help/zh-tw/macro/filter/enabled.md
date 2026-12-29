# Enabled 屬性 (Filter 物件)

指定此篩選是否開啟。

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

以下範例會關閉第一個篩選，但將其保留在清單中。

```javascript
fs = document.filters;
fs.Item( 1 ).Enabled = false;
document.filters = fs;
```

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
