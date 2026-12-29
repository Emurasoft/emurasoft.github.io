# GetAnchorPointX 方法 (Selection 对象)

返回选定内容原点的列号。

### \[JavaScript\]

```javascript
xPos = document.selection.GetAnchorPointX( nFlags );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetAnchorPointX( nFlags )
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回列位置。 |
| eePosLogical | 从先前的新行（或如果是第一行的话，就是文档的开头）返回字符数。 |
| eePosLogicalA | 与 eePosLogical 相同，但把一个全角字符计为 2。 |
| eePosCell | CSV 单元格单位 |

## 示例

### \[JavaScript\]

下面的示例显示选区的起点和终点。锚点是开始选择的位置。

```javascript
s = document.selection;
alert( "From " + s.GetAnchorPointX( eePosLogical ) + " to " + s.GetActivePointX( eePosLogical ) );
```

## 版本

支持 EmEditor 4.03 或之后的版本。
