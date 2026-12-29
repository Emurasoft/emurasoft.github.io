# GetTopPointX 方法 (Selection 对象)

返回选定内容顶部的列号。

### \[JavaScript\]

```javascript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] )
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回列位置。 |
| eePosLogical | 从先前的新行（或如果是第一行的话，就是文档的开头）返回字符数。 |
| eePosLogicalA | 与 eePosLogical 相同，但把一个全角字符计为 2。 |
| eePosCell | CSV 单元格单位。 |

`iSel`

可选项。指定选定内容的索引，以 1 为基准。如果 0 被指定或省略，会指定标准选择。如果指定 1 或更大值，则 `nFlags` 参数必须为 eePosLogical。

## 示例

### \[JavaScript\]

下面的示例在所选文本的两侧插入 "[" 和 "]"。由于先插入开头的字符会使该行的其余部分移动，因此先处理末尾。

```javascript
s = document.selection;
x1 = s.GetTopPointX( eePosLogical );
y1 = s.GetTopPointY( eePosLogical );
x2 = s.GetBottomPointX( eePosLogical );
y2 = s.GetBottomPointY( eePosLogical );
s.SetActivePoint( eePosLogical, x2, y2 );
document.write( "]" );
s.SetActivePoint( eePosLogical, x1, y1 );
document.write( "[" );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
