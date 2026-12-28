# 让宏运行得更快 (教程)

每次更改文档都需要时间，因为 EmEditor 要重绘窗口，还要为 **撤消** 记录更改。宏更改文档的次数越少，运行得就越快。

以下是在某台计算机上，在 20,000 行的每一行前面加上 "- " 所需的时间：

| 方法 | 时间 |
| --- | --- |
| 转到每一行并插入文本 | 9.9 秒 |
| 同上，但使用 `Redraw = false` | 2.0 秒 |
| 用 `GetLine` 读取每一行，然后一次性写入全部文本 | 0.09 秒 |
| 用 `document.Text` 读取全部文本，然后一次性写入 | 0.02 秒 |
| 用正则表达式替换 | 0.006 秒 |

## 只更改文档一次

1. 查找能一次完成全部工作的方法，例如 [`Replace`](../selection/selection_replace)、[`Sort`](../document/sort)、[`DeleteDuplicates`](../document/delete_duplicates) 或 [`BatchReplace`](../selection/batch_replace)。
2. 如果没有这样的方法，请在变量中生成新的文本，然后一次性写入。请参阅[逐行处理 (教程)](tutorial_lines)。
3. 在 CSV 文档中，请使用 [`GetColumn`](../document/getcolumn) 和 [`SetColumn`](../document/setcolumn)，而不是 `GetCell` 和 `SetCell`。

## 如果必须进行多次更改

```javascript
Redraw = false;
CombineHistory = true;
for( y = document.GetLines(); y >= 1; y-- ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "* ";
	}
}
CombineHistory = false;
Redraw = true;
```

- [`Redraw`](../window/window_redraw) 用于停止重绘窗口。请在最后将它设置为 true。
- [`CombineHistory`](../window/combine_history) 将所有更改合并在一起，因此只需执行一次 **撤消**，即可还原所有更改。
- [`DiscardUndo`](../window/discard_undo) 可以在处理超大文档时节省内存，但无法撤消更改。

这个循环从最后一行开始。这样，即使宏插入或删除了行，上方各行的行号也不会改变。
