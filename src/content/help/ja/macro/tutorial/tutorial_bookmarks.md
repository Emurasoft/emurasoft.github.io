# マクロでブックマークを使用する (チュートリアル)

マクロを使用すると、後で確認したい行に目印を付けることができます。次のマクロは、「TODO」を含む各行にブックマークを設定し、最初のブックマークに移動します。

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
status = "ブックマーク: " + document.BookmarkCount + " 個";
```

次のブックマークに移動するには、**F2** キーを押します。[ブックマークを使用するには](../../howto/edit/edit_bookmark)を参照してください。

文字列を検索するだけの場合は、次の 1 行で、同じ処理をはるかに高速に実行できます。

```javascript
document.selection.Find( "TODO", eeFindBookmark );
```

## ブックマークを設定した行を処理するには

次のコマンドには、対応するメソッドがありません。ID を指定して実行します。

| コマンド | マクロの行 |
| --- | --- |
| [\[ブックマークされた行を抽出して新規作成\]](../../cmd/bookmarks/bookmark_extract) | `editor.ExecuteCommandByID( 4590 );` |
| [\[ブックマークされた行を削除\]](../../cmd/bookmarks/bookmark_delete) | `editor.ExecuteCommandByID( 4589 );` |
| [\[ブックマークされた行をコピー\]](../../cmd/bookmarks/bookmark_copy) | `editor.ExecuteCommandByID( 3853 );` |
| [\[ブックマークを反転\]](../../cmd/bookmarks/bookmark_invert) | `editor.ExecuteCommandByID( 4588 );` |
| [\[ブックマークをクリア\]](../../cmd/bookmarks/bookmark_clear) | `editor.ExecuteCommandByID( 4323 );` |

たとえば、次のマクロは、「TODO」を含まない行をすべて削除します。

```javascript
editor.ExecuteCommandByID( 4323 );   // ブックマークをクリア
document.selection.Find( "TODO", eeFindBookmark );
if( document.BookmarkCount > 0 ) {
	editor.ExecuteCommandByID( 4588 );   // ブックマークを反転
	editor.ExecuteCommandByID( 4589 );   // ブックマークされた行を削除
}
```
