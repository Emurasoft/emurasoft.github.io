# HeadingLines 属性 (Document 对象)

检索或设置标题的行数 (不能滚动的区域)。该值必须在 0 到 8 之间。

### \[JavaScript\]

```javascript
n = document.HeadingLines;
document.HeadingLines = n;
```

### \[VBScript\]

```vbscript
n = document.HeadingLines
document.HeadingLines = n
```

## 示例

### \[JavaScript\]

下面的示例使第一行始终显示在窗口顶部。

```javascript
document.HeadingLines = 1;
```

## 版本

支持 EmEditor 14.6 或之后的版本。
