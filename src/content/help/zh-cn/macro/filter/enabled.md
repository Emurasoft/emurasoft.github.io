# Enabled 属性 (Filter 对象)

指定此筛选是否处于打开状态。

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

## 示例

### \[JavaScript\]

下面的示例关闭第一个筛选，但将其保留在列表中。

```javascript
fs = document.filters;
fs.Item( 1 ).Enabled = false;
document.filters = fs;
```

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
