# Point 对象

此对象是文档中的一个位置，由 [`LogicalToView`](../document/logicaltoview)、[`SerialToLogical`](../document/serialtological) 和 [`ViewToLogical`](../document/viewtological) 方法返回。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`x`](x) | 代表 Point 对象的从 1 开始的水平（或字符）位置。 |
| [`y`](y) | 代表 Point 对象的从 1 开始的垂直（或行）位置。 |

## 示例

### \[JavaScript\]

下面的示例显示文档中第 10 个字符的位置。

```javascript
pt = document.SerialToLogical( 10 );
alert( "Line " + pt.y + ", character " + pt.x );
```

## 版本

支持 EmEditor 17.0 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
x
y
```
