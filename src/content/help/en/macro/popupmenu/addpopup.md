# AddPopup Method (PopupMenu Object)

Adds a new submenu to the end of the menu.

### \[JavaScript\]

```javascript
popupmenu.AddPopup( strText, submenu);
```

### \[VBScript\]

```vbscript
popupmenu.AddPopup strText, submenu
```

## Parameters

`strText`

Specifies text to display.

`submenu`

Specifies a separate [PopupMenu Object](index) to display as a new submenu.

## Examples

### \[JavaScript\]

The following example shows a menu with a submenu.

```javascript
submenu = CreatePopupMenu();
submenu.Add( "Upper case", 1 );
submenu.Add( "Lower case", 2 );
menu = CreatePopupMenu();
menu.AddPopup( "Change case", submenu );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
