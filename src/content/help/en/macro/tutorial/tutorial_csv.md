# Work with CSV (Tutorial)

A macro can read and change the [cells of a CSV document](../../howto/edit/edit_csv). Use a CSV mode first: either select it before you run the macro, or select it in the macro. This line selects the first CSV format of the list, which is **Comma-separated** by default:

```javascript
editor.ExecuteCommandByID( 22528 );
```

The examples below use this document:

```
Name,City,Sales
Anna,Berlin,120
Marco,Rome,80
John,London,95
```

## To Read Cells

The [`GetCell` method](../document/getcell) takes the line first, and then the column. This macro adds up the numbers in column 3:

```javascript
nTotal = 0;
nLines = document.GetLines();
for( y = 2; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		nTotal += Number( document.GetCell( y, 3, eeCellIncludeNone ) );
	}
}
alert( nTotal );
```

`eeCellIncludeNone` returns the cell without its quotation marks and without the separator.

## To Change a Cell

```javascript
document.SetCell( 3, 2, "Rome, Italy", eeAutoQuote );
```

With `eeAutoQuote`, the [`SetCell` method](../document/setcell) adds quotation marks if the new text needs them.

## To Read or Add a Whole Column

A column at once is faster than one cell after another. This macro adds a column to the right of column 3, with 10 percent of the sales:

```javascript
list = document.GetColumn( 3, "\n", eeCellIncludeNone ).split( "\n" );
list[0] = "Tax";
for( i = 1; i < list.length; i++ ) {
	if( list[i] != "" ) {
		list[i] = Number( list[i] ) / 10;
	}
}
document.InsertColumn( 4, list.join( "\n" ), "\n", eeAutoQuote );
```

## To Sort and Filter

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
document.Filter( "Berlin", 2, eeFindWholeString );
```

This macro keeps the first line at the top, sorts the lines by column 3 from the largest number, and shows only the lines of Berlin.

For more methods, such as `Join`, `SplitColumn`, and `PivotTable`, see the [`Document` object](../document/index) and the [`Editor` object](../editor/index).

To make an HTML table, a Markdown table, or JSON from a CSV document, see [Convert a CSV Document to Another Format (Tutorial)](tutorial_csv_convert).
