# 显示菜单 (教程)

宏可以显示菜单，并执行用户选择的操作。这样，一个工具栏按钮或一个快捷键就可以有多种功能。

下面的宏在所选文本的两侧加上符号：

```javascript
menu = CreatePopupMenu();
menu.Add( "\"引号\"", 1 );
menu.Add( "(圆括号)", 2 );
menu.Add( "[方括号]", 3 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "删除空格", 4 );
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

- [`Add`](../popupmenu/add) 的第二个参数是菜单项的编号。每个菜单项请使用不同的编号，并且不要使用 0。
- [`Track`](../popupmenu/track) 在光标处显示菜单，并返回所选菜单项的编号。如果用户按 **Esc**，则返回 0。要在鼠标指针处显示菜单，请使用 `menu.Track( eePosMouse )`。
- 要将菜单项显示为灰色，请添加 `eeMenuGrayed`。要显示复选标记，请添加 `eeMenuChecked`。
- 要在菜单中放入另一个菜单，请使用 [`AddPopup`](../popupmenu/addpopup)。

## 根据文档生成菜单

下面的宏显示 Markdown 文档的所有标题，并转到所选的标题：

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

每个菜单项的编号就是该标题所在的行号。
