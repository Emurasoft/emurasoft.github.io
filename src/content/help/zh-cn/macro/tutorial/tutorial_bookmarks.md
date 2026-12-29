# 在宏中使用书签 (教程)

宏可以标记你想查看的行。下面的宏为每个包含 "TODO" 的行设置书签，并转到其中的第一行：

```javascript
nLines = document.GetLines();
yFirst = 0;
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
		if( yFirst == 0 ) {
			yFirst = y;
		}
	}
}
if( yFirst != 0 ) {
	document.selection.SetActivePoint( eePosLogical, 1, yFirst );
}
status = document.BookmarkCount + " 个书签";
```

按 **F2** 可以转到下一个书签。请参阅[使用书签](../../howto/edit/edit_bookmark)。

如果只需要查找字符串，一行代码就能完成同样的工作，而且快得多：

```javascript
document.selection.Find( "TODO", eeFindBookmark );
```

## 处理书签行

以下命令没有对应的方法。请使用命令的 ID 来运行：

| 命令 | 宏的代码 |
| --- | --- |
| [**提取书签行至新文件中**](../../cmd/bookmarks/bookmark_extract) | `editor.ExecuteCommandByID( 4590 );` |
| [**删除书签行**](../../cmd/bookmarks/bookmark_delete) | `editor.ExecuteCommandByID( 4589 );` |
| [**复制书签行**](../../cmd/bookmarks/bookmark_copy) | `editor.ExecuteCommandByID( 3853 );` |
| [**反转书签**](../../cmd/bookmarks/bookmark_invert) | `editor.ExecuteCommandByID( 4588 );` |
| [**清除所有书签**](../../cmd/bookmarks/bookmark_clear) | `editor.ExecuteCommandByID( 4323 );` |

例如，下面的宏删除所有不包含 "TODO" 的行：

```javascript
editor.ExecuteCommandByID( 4323 );   // 清除所有书签
document.selection.Find( "TODO", eeFindBookmark );
if( document.BookmarkCount > 0 ) {
	editor.ExecuteCommandByID( 4588 );   // 反转书签
	editor.ExecuteCommandByID( 4589 );   // 删除书签行
}
```
