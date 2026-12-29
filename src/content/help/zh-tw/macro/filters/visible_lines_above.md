# VisibleLinesAbove 屬性 (Filters 集合)

指定符合行以上可見行的行數。

### \[JavaScript\]

```javascript
n = list.VisibleLinesAbove;
list.VisibleLinesAbove = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesAbove
list.VisibleLinesAbove = n
```

## 備註

值必須是 0 到 20。

## 範例

### \[JavaScript\]

以下範例會顯示包含「cherry」的行，以及每個符合行的上一行和下一行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "cherry", true );
fs.VisibleLinesAbove = 1;
fs.VisibleLinesBelow = 1;
document.filters = fs;
```

## 版本

支援 EmEditor 16.2 或之後的版本。
