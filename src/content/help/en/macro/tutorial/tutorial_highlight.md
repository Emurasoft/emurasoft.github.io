# Change Colors and Highlighted Words (Tutorial)

The colors and the highlighted words belong to a [configuration](../../dlg/properties/index), so they change for all documents that use it. The macros below change the configuration of the current document.

## To Highlight the Word at the Cursor

This macro adds the selected word, or the word at the cursor, to the highlighted words:

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
if( str != "" ) {
	cfg = document.Config;
	cfg.Highlight.Enabled = true;
	cfg.Highlight.List.Add( str, 0, true, false, false, true, false, false );
	cfg.Save();
}
```

The second value is the number of the color: 0 is Highlight (1), 1 is Highlight (2), and so on. See the [`Add` method](../highlight_list/add) for the others.

## To Remove a Highlighted Word

```javascript
str = prompt( "Word:", "" );
if( str != "" ) {
	cfg = document.Config;
	list = cfg.Highlight.List;
	for( i = list.Count; i >= 1; i-- ) {
		if( list.Item( i ).Name == str ) {
			list.Remove( i );
		}
	}
	cfg.Save();
}
```

## To Highlight the Words of a List

This macro highlights each line of the current document as a word in the JavaScript configuration:

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	if( cfgs.Item( i ).Name == "JavaScript" ) {
		cfg = cfgs.Item( i );
		for( y = 1; y <= document.GetLines(); y++ ) {
			if( document.GetLine( y ) != "" ) {
				cfg.Highlight.List.Add( document.GetLine( y ), 0, true, false, false, true, false, false );
			}
		}
		cfg.Save();
	}
}
```

## To Change a Color

The function `rgb` makes the value from red, green, and blue, each from 0 to 255:

```javascript
function rgb( r, g, b ) {
	return r | ( g << 8 ) | ( b << 16 );
}
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorHighlight1 );
item.TextColor = rgb( 200, 0, 0 );
item.BackColor = rgb( 255, 255, 200 );
cfg.Save();
```

For the other colors, see the [`Item` property](../display_list/item) of the `DisplayList` collection.

## See Also

- [Read and Change Settings (Tutorial)](tutorial_settings)
- [To Highlight Specified Words](../../howto/customize/usage_hilite)
