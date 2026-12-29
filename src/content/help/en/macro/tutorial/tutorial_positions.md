# Lines, Columns, and Positions (Tutorial)

Many methods use a line number (`y`) and a column number (`x`). Most of these numbers begin with 1, so the beginning of the document is line 1, column 1.

This macro reads the position of the cursor, inserts a line at the top of the document, and then returns to the same text:

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
document.selection.StartOfDocument();
document.write( "// Title\r\n" );
document.selection.SetActivePoint( eePosLogical, x, y + 1 );
```

## The Kinds of Positions

The first parameter tells what the numbers mean:

| Value | Line | Column |
| --- | --- | --- |
| `eePosLogical` | The line number in the file | The number of characters from the beginning of the line |
| `eePosView` | The line number on the screen | The column on the screen |
| `eePosCellLogical` | The line number in the file | The column number of the CSV document |
| `eePosCellView` | The line number on the screen | The column number of the CSV document |

- Use `eePosLogical` in most macros. `GetLine` uses the same line numbers.
- The numbers of `eePosView` are different when long lines are wrapped, or when a filter hides some lines. A tab or a full-width character uses two or more columns on the screen.
- To change one kind to the other, use the [`LogicalToView`](../document/logicaltoview) and [`ViewToLogical`](../document/viewtological) methods.

If `x` is larger than the length of the line, `SetActivePoint` moves the cursor to the end of the line. If the line does not exist, the cursor does not move.

## Positions in a String

In JavaScript, the first character of a string is 0, but the first column is 1. Add 1 when you use the result of `indexOf` as a column:

```javascript
y = document.selection.GetActivePointY( eePosLogical );
n = document.GetLine( y ).indexOf( "TODO" );
if( n != -1 ) {
	document.selection.SetActivePoint( eePosLogical, n + 1, y );
	document.selection.SetActivePoint( eePosLogical, n + 5, y, true );
}
```

An emoji and some rare characters use two positions, both in a string and in `eePosLogical`.

## Numbers That Begin with 0

These numbers begin with 0:

- The index of [`Matches`](../matches/item) and [`CharacterRanges`](../character_ranges/item)
- [`FirstIndex`](../match/first_index) of the `Match` object
- [`NarrowingTop`](../document/narrowing_top) of the `Document` object

The index of the other collections, such as `editor.Documents` and `document.filters`, begins with 1.
