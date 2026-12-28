# CreatePopupMenu Method (Window Object)

Creates a popup menu.

### \[JavaScript\]

```javascript
popupmenu = CreatePopupMenu();
```

### \[VBScript\]

```vbscript
Set popupmenu = CreatePopupMenu
```

## Return Values

Returns a newly created PopupMenu Object.

## Examples

### \[JavaScript\]

The following example displays a menu with two items, and displays the number of the selected item.

```javascript
menu = CreatePopupMenu();
menu.Add( "Copy the path", 1 );
menu.Add( "Copy the name", 2 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( n );
}
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
