# Begin 属性 (Filter 对象)

指定在每行中要搜索的部分的第一个字符。行的第一个字符为 1。如果该值为 0，则只搜索每行末尾的若干个字符，[`End`](end) 为该字符数加 1。仅当 [`Column`](column) 属性为 -1 时使用。

### \[JavaScript\]

```javascript
n = item.Begin;
item.Begin = n;
```

### \[VBScript\]

```vbscript
n = item.Begin
item.Begin = n
```

## 示例

### \[JavaScript\]

下面的示例只显示前 5 个字符中包含 "an" 的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "an", true );
fs.Item( 1 ).Column = -1;
fs.Item( 1 ).Begin = 1;
fs.Item( 1 ).End = 6;
document.filters = fs;
```

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
