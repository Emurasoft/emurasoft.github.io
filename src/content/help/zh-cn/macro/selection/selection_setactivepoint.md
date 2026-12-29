# SetActivePoint 方法 (Selection 对象)

设置光标位置。

### \[JavaScript\]

```javascript
document.selection.SetActivePoint( nFlags, xPos, yPos [, bExtend [, iSel ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SetActivePoint nFlags, xPos, yPos [, bExtend [, iSel ] ]
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 按视图中的列位置以及行号指定。 |
| eePosLogical | 按从先前的新行（或如果是第一行的话，就是文档的开头）计起的字符和行数。 |
| eePosLogicalA | 与 eePosLogical 相同，但把一个全角字符计为 2。 |
| eePosCellLogical | 逻辑坐标中的 CSV 单元格单位。 |
| eePosCellView | 显示坐标中的 CSV 单元格单位。 |

`xPos`

指定光标位置的列号。

`yPos`

指定光标位置的行号。

`bExtend`

可选项。决定是否要扩展当前选区。如果 `bExtend` 是
true，那么选区的活动端会移动到要扩展的地方，而定位端则保留在它原来的位置。不然，两端都被移动到指定的位置。

`iSel`

可选项。指定选定内容的索引，以 1 为基准。如果 0 被指定或省略，会指定标准选择。如果指定 1 或更大值，则 `nFlags` 参数必须为 eePosLogical。

## 备注

如果 `xPos` 大于行的长度，光标会移动到行末。如果该行不存在，光标不会移动。

## 示例

### \[JavaScript\]

下面的示例将光标移动到第 3 行的开头。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
```

下面的示例选择从第 2 行开头到第 4 行开头的文本。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 2 );
document.selection.SetActivePoint( eePosLogical, 1, 4, true );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
