# メニューを表示する (チュートリアル)

マクロでメニューを表示し、ユーザーが選択した処理を実行できます。この方法を使用すると、1 つのツール バー ボタンやショートカット キーに、多くの機能を持たせることができます。

次のマクロは、選択した文字列を記号で囲みます。

```javascript
menu = CreatePopupMenu();
menu.Add( "\"引用符\"", 1 );
menu.Add( "(丸括弧)", 2 );
menu.Add( "[角括弧]", 3 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "空白を削除", 4 );
n = menu.Track( 0 );

str = document.selection.Text;
switch( n ) {
case 1:
	document.selection.Text = "\"" + str + "\"";
	break;
case 2:
	document.selection.Text = "(" + str + ")";
	break;
case 3:
	document.selection.Text = "[" + str + "]";
	break;
case 4:
	document.selection.Text = str.replace( / /g, "" );
	break;
}
```

- [`Add`](../popupmenu/add) の 2 番目のパラメーターは、項目の番号です。項目ごとに異なる番号を指定し、0 は使用しないでください。
- [`Track`](../popupmenu/track) は、カーソル位置にメニューを表示し、選択された項目の番号を返します。ユーザーが **Esc** キーを押した場合は 0 を返します。マウス ポインターの位置にメニューを表示するには、`menu.Track( eePosMouse )` と書きます。
- 項目を淡色で表示するには、`eeMenuGrayed` を指定します。チェック マークを付けるには、`eeMenuChecked` を指定します。
- メニューの中に別のメニューを追加するには、[`AddPopup`](../popupmenu/addpopup) を使用します。

## 文書の内容からメニューを作成するには

次のマクロは、Markdown 文書のすべての見出しをメニューに表示し、選択された見出しに移動します。

```javascript
menu = CreatePopupMenu();
nLines = document.GetLines();
n = 0;
for( y = 1; y <= nLines && n < 50; y++ ) {
	str = document.GetLine( y );
	if( /^#+ /.test( str ) ) {
		menu.Add( str, y );
		n++;
	}
}
if( n > 0 ) {
	y = menu.Track( 0 );
	if( y != 0 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
	}
}
```

各項目の番号には、見出しの行番号を使用しています。
