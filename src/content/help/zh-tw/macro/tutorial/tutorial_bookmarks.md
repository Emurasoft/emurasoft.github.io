# 在巨集中使用書籤 (教學)

巨集可以標記您想要查看的行。此巨集會在每個包含「TODO」的行上設定書籤，並移至其中的第一行：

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
status = document.BookmarkCount + " 個書籤";
```

按 **F2** 可移至下一個書籤。請參閱[使用書籤](../../howto/edit/edit_bookmark)。

如果只需要尋找字串，下面這一行就能完成相同的工作，而且快得多：

```javascript
document.selection.Find( "TODO", eeFindBookmark );
```

## 處理書籤標示行

下列命令沒有專用的方法。請使用命令的 ID 來執行：

| 命令 | 巨集中的寫法 |
| --- | --- |
| [**擷取書籤標示行至新檔案**](../../cmd/bookmarks/bookmark_extract) | `editor.ExecuteCommandByID( 4590 );` |
| [**刪除書籤標示行**](../../cmd/bookmarks/bookmark_delete) | `editor.ExecuteCommandByID( 4589 );` |
| [**複製書籤標示行**](../../cmd/bookmarks/bookmark_copy) | `editor.ExecuteCommandByID( 3853 );` |
| [**反轉書籤**](../../cmd/bookmarks/bookmark_invert) | `editor.ExecuteCommandByID( 4588 );` |
| [**清除所有書籤**](../../cmd/bookmarks/bookmark_clear) | `editor.ExecuteCommandByID( 4323 );` |

例如，此巨集會刪除所有不包含「TODO」的行：

```javascript
editor.ExecuteCommandByID( 4323 );   // 清除所有書籤
document.selection.Find( "TODO", eeFindBookmark );
if( document.BookmarkCount > 0 ) {
	editor.ExecuteCommandByID( 4588 );   // 反轉書籤
	editor.ExecuteCommandByID( 4589 );   // 刪除書籤標示行
}
```
