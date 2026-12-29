# VisibleLinesBelow 屬性 (Filters 集合)

指定符合行以下可見行的行數。

### \[JavaScript\]

```javascript
n = list.VisibleLinesBelow;
list.VisibleLinesBelow = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesBelow
list.VisibleLinesBelow = n
```

## 備註

值必須是 0 到 20。

## 範例

### \[JavaScript\]

以下範例也會顯示每個符合行下方的 2 行。

```javascript
fs = document.filters;
fs.VisibleLinesBelow = 2;
document.filters = fs;
```

## 版本

支援 EmEditor 16.2 或之後的版本。
