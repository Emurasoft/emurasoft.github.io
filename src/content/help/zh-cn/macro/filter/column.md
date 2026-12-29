# Column 属性 (Filter 对象)

指定搜索的位置：CSV 的列号；0 表示整行；-1 表示 [`Begin`](begin) 和 [`End`](end) 属性之间的部分。

### \[JavaScript\]

```javascript
n = item.Column;
item.Column = n;
```

### \[VBScript\]

```vbscript
n = item.Column
item.Column = n
```

## 示例

### \[JavaScript\]

下面的示例只显示 CSV 文档中第 2 列包含 "Rome" 的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "Rome", true );
fs.Item( 1 ).Column = 2;
document.filters = fs;
```

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
