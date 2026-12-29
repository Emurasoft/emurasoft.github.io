# GetAnchorPointY 方法 (Selection 对象)

返回选定内容原点的行号。

### \[JavaScript\]

```javascript
yPos = document.selection.GetAnchorPointY( nFlags );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetAnchorPointY( nFlags )
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回视图中的行号。 |
| eePosLogical | 返回逻辑行号，取决于从文档起始位置开始的新行数。 |
| eePosCellLogical | 逻辑坐标中的 CSV 单元格单位。 |
| eePosCellView | 显示坐标中的 CSV 单元格单位。 |

## 示例

### \[JavaScript\]

下面的示例显示所选的行数。

```javascript
s = document.selection;
n = Math.abs( s.GetActivePointY( eePosLogical ) - s.GetAnchorPointY( eePosLogical ) ) + 1;
alert( n );
```

## 版本

支持 EmEditor 4.03 或之后的版本。
