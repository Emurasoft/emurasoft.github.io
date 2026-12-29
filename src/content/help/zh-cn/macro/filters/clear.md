# Clear 方法 (Filters 集合)

删除集合中的所有项目。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 示例

### \[JavaScript\]

下面的示例删除所有筛选，并显示所有行。

```javascript
fs = document.filters;
fs.Clear();
document.filters = fs;
```

## 版本

支持 EmEditor Professional 20.0 或之后的版本。
