# Clear 方法 (Filters 集合)

刪除集合中的所有項目。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 範例

### \[JavaScript\]

以下範例會移除所有篩選，並顯示所有行。

```javascript
fs = document.filters;
fs.Clear();
document.filters = fs;
```

## 版本

支援 EmEditor Professional 20.0 或之後的版本。
