# NarrowingBottom 属性 (Document 对象)

检索或设置仅编辑区域的底部 ( y 轴)。-1 代表没有设置仅编辑选区。该值是仅编辑区域最后一行的下一行的行号（从 0 开始）。例如，10 表示仅编辑区域到文档的第 10 行为止。

### \[JavaScript\]

```javascript
n = document.NarrowingBottom;
document.NarrowingBottom = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingBottom
document.NarrowingBottom = n
```

## 示例

### \[JavaScript\]

下面的示例只允许编辑前两行。

```javascript
document.NarrowingTop = 0;
document.NarrowingBottom = 2;
```

## 版本

支持 EmEditor 14.6 或之后的版本。
