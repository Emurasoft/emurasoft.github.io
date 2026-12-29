# Show a Menu (Tutorial)

A macro can show a menu, and do the task that the user selects. In this way, one toolbar button or one shortcut key can have many functions.

This macro puts the selected text between two marks:

```javascript
menu = CreatePopupMenu();
menu.Add( "\"Quotation marks\"", 1 );
menu.Add( "(Parentheses)", 2 );
menu.Add( "[Brackets]", 3 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Remove spaces", 4 );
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

- The second parameter of [`Add`](../popupmenu/add) is a number for the item. Use a different number for each item, and do not use 0.
- [`Track`](../popupmenu/track) shows the menu at the cursor, and returns the number of the selected item. It returns 0 if the user presses **Esc**. To show the menu at the mouse pointer, use `menu.Track( eePosMouse )`.
- To show an item in gray, add `eeMenuGrayed`. To show a check mark, add `eeMenuChecked`.
- To put a menu in another menu, use [`AddPopup`](../popupmenu/addpopup).

## To Make the Menu from the Document

This macro shows all the headings of a Markdown document, and goes to the selected one:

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

The number of each item is the number of its line.
