# Process Each Line (Tutorial)

Many macros do the same work for each line of the document. The [`GetLines` method](../document/getlines) returns the number of lines, and the [`GetLine` method](../document/getline) returns the text of a line. The first line is 1.

This macro puts a number before each line that is not empty:

```javascript
nLines = document.GetLines();
list = [];
n = 0;
for( y = 1; y <= nLines; y++ ) {
	str = document.GetLine( y );
	if( str != "" ) {
		n++;
		str = n + ". " + str;
	}
	list.push( str );
}
document.selection.SelectAll();
document.selection.Text = list.join( "\r\n" );
```

The macro first makes the new text in a list, and then replaces the whole document once. This is much faster than changing one line after another. See [Make a Macro Faster (Tutorial)](tutorial_speed).

## To Process Only the Selected Lines

The [`GetTopPointY`](../selection/selection_gettoppointy) and [`GetBottomPointY`](../selection/selection_getbottompointy) methods return the first and the last line of the selection:

```javascript
yTop = document.selection.GetTopPointY( eePosLogical );
yBottom = document.selection.GetBottomPointY( eePosLogical );
nChars = 0;
for( y = yTop; y <= yBottom; y++ ) {
	nChars += document.GetLine( y ).length;
}
alert( ( yBottom - yTop + 1 ) + " lines, " + nChars + " characters" );
```

## To Change Only One Line

```javascript
y = document.selection.GetActivePointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y );
document.selection.EndOfLine( true, eeLineLogical );
document.selection.Text = document.selection.Text.toUpperCase();
```

This macro selects the line of the cursor without its newline character, and changes the letters to upper case.

## Tips

If a [regular expression](../../howto/search/search_regexp) can do the work, use the [`Replace` method](../selection/selection_replace) instead of a loop. This line puts "- " before each line:

```javascript
document.selection.Replace( "^", "- ", eeReplaceAll | eeFindReplaceRegExp );
```
