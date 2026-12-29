# Add Method (PopupMenu Object)

Adds a new item to the end of the menu.

### \[JavaScript\]

```javascript
popupmenu.Add( strText, id[, flags] );
```

### \[VBScript\]

```vbscript
popupmenu.Add strText, id[, flags]
```

## Parameters

`strText`

Specifies text to display. If eeMenuSeparator is set in the `flags` parameter, an empty string must be specified.

`id`

Specifies the identifier of the new menu item. The Track Method uses this identifier as the return value. If eeMenuSeparator is set in the `flags` parameter, 0 must be specified.

`flags`

Optional. Specifies status of the item. The following flags can be specified.

|     |     |
| --- | --- |
| eeMenuChecked | Places a check mark next to the menu item. |
| eeMenuGrayed | Disables the menu item and grays it so that it cannot be selected. |
| eeMenuSeparator | Draws a horizontal dividing line. This flag cannot be combined with others. |

## Examples

### \[JavaScript\]

The following example shows a menu with two items and a line between them.

```javascript
menu = CreatePopupMenu();
menu.Add( "Upper case", 1 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Lower case", 2 );
result = menu.Track( eePosMouse );
if( result == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( result == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
