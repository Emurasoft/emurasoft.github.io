# 处理多个选区 (教程)

EmEditor 可以同时有[两个或更多选区](../../howto/edit/edit_multiple)。宏可以创建和读取这些选区，也可以同时更改所有选区。

下面的宏选择所有以大写字母开头的单词，并将其转换为大写：

```javascript
document.selection.Find( "\\b[A-Z]\\w+", eeFindSelectAll | eeFindReplaceRegExp | eeFindReplaceCase );
document.selection.ChangeCase( eeCaseUpperCase );
```

[`Count` 属性](../selection/selection_count)返回选区的数量。如果只有普通选区，则返回 0。如果有两个或更多选区，[`Text` 属性](../selection/selection_text)会返回所有选区的文本，每个选区占一行：

```javascript
if( document.selection.Count > 1 ) {
	list = document.selection.Text.split( "\r\n" );
	alert( list[0] );
}
```

## 垂直选择

下面的宏选择前四行的第 1 列到第 3 列，然后将其删除：

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 1 );
document.selection.Mode = eeModeBox;
document.selection.SetActivePoint( eePosLogical, 4, 4, true );
document.selection.Delete();
```

[`Mode` 属性](../selection/selection_mode)用于更改选区的类型。另请参阅[选择文档的一部分](../../howto/edit/edit_select)。
