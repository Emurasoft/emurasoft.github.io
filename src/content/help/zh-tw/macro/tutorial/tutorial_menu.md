# 顯示功能表 (教學)

巨集可以顯示功能表，並執行使用者所選擇的工作。這樣一來，一個工具列按鈕或一個快速鍵就能有許多功能。

此巨集會將選取的文字放在一對符號之間：

```javascript
menu = CreatePopupMenu();
menu.Add( "\"引號\"", 1 );
menu.Add( "(圓括號)", 2 );
menu.Add( "[方括號]", 3 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "移除空格", 4 );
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

- [`Add`](../popupmenu/add) 的第二個參數是項目的編號。每個項目請使用不同的編號，並且不要使用 0。
- [`Track`](../popupmenu/track) 會在游標處顯示功能表，並傳回所選項目的編號。如果使用者按 **Esc**，則傳回 0。若要在滑鼠指標處顯示功能表，請使用 `menu.Track( eePosMouse )`。
- 若要將項目顯示為灰色，請加上 `eeMenuGrayed`。若要顯示核取記號，請加上 `eeMenuChecked`。
- 若要將功能表放在另一個功能表中，請使用 [`AddPopup`](../popupmenu/addpopup)。

## 從文件建立功能表

此巨集會顯示 Markdown 文件的所有標題，並移至所選的標題：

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

每個項目的編號就是該標題的行號。
