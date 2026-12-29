# Convert a CSV Document to Another Format (Tutorial)

The macros below read the cells of a CSV document, and write them to a new document in another format. Before you run them, open the CSV document in the right CSV mode. The first line must have the names of the columns.

## To Make an HTML Table

```javascript
function escapeHtml( str ) {
	return str.replace( /&/g, "&amp;" ).replace( /</g, "&lt;" ).replace( />/g, "&gt;" );
}
rows = document.GetLines();
cols = document.GetColumns();
str = "<table>\r\n";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	tag = y == 1 ? "th" : "td";
	str += "<tr>";
	for( x = 1; x <= cols; x++ ) {
		str += "<" + tag + ">" + escapeHtml( document.GetCell( y, x, eeCellIncludeNone ) ) + "</" + tag + ">";
	}
	str += "</tr>\r\n";
}
str += "</table>\r\n";
editor.NewFile();
document.write( str );
```

[`GetCell`](../document/getcell) with eeCellIncludeNone returns the text of a cell without its quotation marks. `escapeHtml` changes the characters that have a special meaning in HTML.

## To Make a Markdown Table

```javascript
rows = document.GetLines();
cols = document.GetColumns();
str = "";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	str += "|";
	for( x = 1; x <= cols; x++ ) {
		str += " " + document.GetCell( y, x, eeCellIncludeNone ).replace( /\|/g, "\\|" ) + " |";
	}
	str += "\r\n";
	if( y == 1 ) {
		str += "|";
		for( x = 1; x <= cols; x++ ) {
			str += " --- |";
		}
		str += "\r\n";
	}
}
editor.NewFile();
document.write( str );
```

## To Make JSON

This macro writes one object for each line, with the names of the first line:

```javascript
rows = document.GetLines();
cols = document.GetColumns();
list = [];
for( y = 2; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	item = {};
	for( x = 1; x <= cols; x++ ) {
		item[ document.GetCell( 1, x, eeCellIncludeNone ) ] = document.GetCell( y, x, eeCellIncludeNone );
	}
	list.push( item );
}
editor.NewFile();
document.write( JSON.stringify( list, null, 2 ) );
```

All values are strings. To write a column as numbers, use `parseFloat`.

## Tips

- If cells contain newline characters, a cell has more than one line, and these macros do not work.
- To change only the delimiter, for example, from commas to tabs, you do not need a macro. Use [Convert to CSV (multiple items) command](../../cmd/csv/convert_to_sv).

## See Also

- [Work with CSV (Tutorial)](tutorial_csv)
