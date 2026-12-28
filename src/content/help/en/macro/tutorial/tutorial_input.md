# Ask for Input (Tutorial)

## To Ask for Text

The [`prompt` method](../window/window_prompt) shows a text box. This macro asks for a word, and displays how many times it appears:

```javascript
str = prompt( "Word to count:", document.selection.Text );
if( str != "" ) {
	n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
	alert( n );
}
```

The method returns an empty string if the user clicks **Cancel**.

## To Ask a Question

The [`confirm` method](../window/window_confirm) shows **OK** and **Cancel**, and returns true for **OK**:

```javascript
if( confirm( "Sort all the lines?" ) ) {
	document.Sort( "A+", 0 );
}
```

## To Show a List of Choices

The [`PopupMenu` object](../popupmenu/index) shows a menu at the cursor:

```javascript
menu = CreatePopupMenu();
menu.Add( "Upper case", 1 );
menu.Add( "Lower case", 2 );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

The `Track` method returns the number of the selected item, or 0 if the user selects nothing.

## To Ask for a File

```javascript
strFile = editor.FileDialog( eeFileDialogOpen );
if( strFile != "" ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
```

See the [`FileDialog` method](../editor/filedialog) for the title and the types of files.
