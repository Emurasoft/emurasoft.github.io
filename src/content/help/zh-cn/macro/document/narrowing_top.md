# NarrowingTop 属性 (Document 对象)

检索或设置仅编辑区域的顶部 ( y 轴)。-1 代表没有设置仅编辑选区。该值是仅编辑区域第一行的行号（从 0 开始），因此文档的第一行为 0。

### \[JavaScript\]

```javascript
n = document.NarrowingTop;
document.NarrowingTop = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingTop
document.NarrowingTop = n
```

## 示例

### \[JavaScript\]

下面的示例只允许编辑第 2 行到第 3 行。

```javascript
document.NarrowingTop = 1;
document.NarrowingBottom = 3;
```

## 版本

支持 EmEditor 14.6 或之后的版本。
