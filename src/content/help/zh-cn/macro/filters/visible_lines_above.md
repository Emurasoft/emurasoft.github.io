# VisibleLinesAbove 属性 (Filters 集合)

指定匹配行以上可见行的行数。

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

## 备注

该值必须是 0 到 20。

## 示例

### \[JavaScript\]

下面的示例显示包含 "cherry" 的行，以及这些行的上一行和下一行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "cherry", true );
fs.VisibleLinesAbove = 1;
fs.VisibleLinesBelow = 1;
document.filters = fs;
```

## 版本

支持 EmEditor 16.2 或之后的版本。
