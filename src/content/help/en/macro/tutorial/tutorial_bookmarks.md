# Use Bookmarks in a Macro (Tutorial)

A macro can mark the lines that you want to look at. This macro sets a bookmark on each line that has "TODO", and goes to the first one:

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
status = document.BookmarkCount + " bookmarks";
```

Press **F2** to go to the next bookmark. See [To Use Bookmarks](../../howto/edit/edit_bookmark).

If you only need to find a string, one line does the same work much faster:

```javascript
document.selection.Find( "TODO", eeFindBookmark );
```

## To Do Something with the Bookmarked Lines

These commands have no method of their own. Run them with their ID:

| Command | Line of the macro |
| --- | --- |
| [**Extract Bookmarked Lines to New File**](../../cmd/bookmarks/bookmark_extract) | `editor.ExecuteCommandByID( 4590 );` |
| [**Delete Bookmarked Lines**](../../cmd/bookmarks/bookmark_delete) | `editor.ExecuteCommandByID( 4589 );` |
| [**Copy Bookmarked Lines**](../../cmd/bookmarks/bookmark_copy) | `editor.ExecuteCommandByID( 3853 );` |
| [**Invert Bookmarks**](../../cmd/bookmarks/bookmark_invert) | `editor.ExecuteCommandByID( 4588 );` |
| [**Clear All Bookmarks**](../../cmd/bookmarks/bookmark_clear) | `editor.ExecuteCommandByID( 4323 );` |

For example, this macro deletes all the lines that do not have "TODO":

```javascript
editor.ExecuteCommandByID( 4323 );   // Clear All Bookmarks
document.selection.Find( "TODO", eeFindBookmark );
if( document.BookmarkCount > 0 ) {
	editor.ExecuteCommandByID( 4588 );   // Invert Bookmarks
	editor.ExecuteCommandByID( 4589 );   // Delete Bookmarked Lines
}
```
