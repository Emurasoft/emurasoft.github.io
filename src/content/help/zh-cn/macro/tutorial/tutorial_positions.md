# 行、列和位置 (教程)

许多方法都使用行号 (`y`) 和列号 (`x`)。这些编号大多从 1 开始，因此文档的开头是第 1 行第 1 列。

下面的宏获取光标的位置，在文档顶部插入一行，然后回到原来的文本处：

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
document.selection.StartOfDocument();
document.write( "// 标题\r\n" );
document.selection.SetActivePoint( eePosLogical, x, y + 1 );
```

## 位置的类型

第一个参数指定这些编号的含义：

| 值 | 行 | 列 |
| --- | --- | --- |
| `eePosLogical` | 文件中的行号 | 从行首算起的字符数 |
| `eePosView` | 屏幕上的行号 | 屏幕上的列 |
| `eePosCellLogical` | 文件中的行号 | CSV 文档的列号 |
| `eePosCellView` | 屏幕上的行号 | CSV 文档的列号 |

- 大多数宏都应使用 `eePosLogical`。`GetLine` 使用相同的行号。
- 如果长行已换行显示，或者筛选隐藏了某些行，`eePosView` 的编号就会不同。制表符或全角字符在屏幕上占两列或更多列。
- 要在文件中的位置和屏幕上的位置之间转换，请使用 [`LogicalToView`](../document/logicaltoview) 和 [`ViewToLogical`](../document/viewtological) 方法。

如果 `x` 大于行的长度，`SetActivePoint` 会将光标移动到行末。如果该行不存在，光标不会移动。

## 字符串中的位置

在 JavaScript 中，字符串的第一个字符是 0，而第一列是 1。将 `indexOf` 的结果用作列号时，请加上 1：

```javascript
y = document.selection.GetActivePointY( eePosLogical );
n = document.GetLine( y ).indexOf( "TODO" );
if( n != -1 ) {
	document.selection.SetActivePoint( eePosLogical, n + 1, y );
	document.selection.SetActivePoint( eePosLogical, n + 5, y, true );
}
```

无论是在字符串中还是在 `eePosLogical` 中，表情符号和某些罕见字符都占两个位置。

## 从 0 开始的编号

以下编号从 0 开始：

- [`Matches`](../matches/item) 和 [`CharacterRanges`](../character_ranges/item) 的索引
- `Match` 对象的 [`FirstIndex`](../match/first_index)
- `Document` 对象的 [`NarrowingTop`](../document/narrowing_top)

其他集合（例如 `editor.Documents` 和 `document.filters`）的索引从 1 开始。
