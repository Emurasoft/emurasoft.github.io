# VisibleLinesBelow 属性 (Filters 集合)

指定匹配行以下可见行的行数。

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

## 备注

该值必须是 0 到 20。

## 示例

### \[JavaScript\]

下面的示例同时显示每个匹配行下方的 2 行。

```javascript
fs = document.filters;
fs.VisibleLinesBelow = 2;
document.filters = fs;
```

## 版本

支持 EmEditor 16.2 或之后的版本。
