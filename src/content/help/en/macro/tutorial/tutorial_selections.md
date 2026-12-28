# Work with Two or More Selections (Tutorial)

EmEditor can have [two or more selections](../../howto/edit/edit_multiple) at the same time. A macro can make them, read them, and change all of them at once.

This macro selects all the words that begin with a capital letter, and changes them to upper case:

```javascript
document.selection.Find( "\\b[A-Z]\\w+", eeFindSelectAll | eeFindReplaceRegExp | eeFindReplaceCase );
document.selection.ChangeCase( eeCaseUpperCase );
```

The [`Count` property](../selection/selection_count) returns the number of the selections, or 0 if there is only a normal selection. When there are two or more selections, the [`Text` property](../selection/selection_text) returns the text of all the selections, one on each line:

```javascript
if( document.selection.Count > 1 ) {
	list = document.selection.Text.split( "\r\n" );
	alert( list[0] );
}
```

## Vertical Selection

This macro selects columns 1 through 3 of the first four lines, and deletes them:

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 1 );
document.selection.Mode = eeModeBox;
document.selection.SetActivePoint( eePosLogical, 4, 4, true );
document.selection.Delete();
```

The [`Mode` property](../selection/selection_mode) changes the kind of the selection. See also [To Select a Portion of a Document](../../howto/edit/edit_select).
