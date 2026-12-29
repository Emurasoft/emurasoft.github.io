# Track Method (PopupMenu Object)

Displays the popup menu, and retrieves the identifier of the selected menu item.

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## Parameters

`flags`

Optional. Specifies where the menu should be displayed. The following value can be specified. If not specified, the popup menu will be displayed at the current cursor position.

|     |     |
| --- | --- |
| eePosMouse | Displays the popup menu at the current mouse pointer position. |

## Return Values

Returns the identifier of the selected menu item, or 0 if no item is selected.

## Examples

### \[JavaScript\]

The following example shows a menu at the cursor, and displays the text of the selected item.

```javascript
menu = CreatePopupMenu();
menu.Add( "First", 1 );
menu.Add( "Second", 2, eeMenuChecked );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Third", 3 );
n = menu.Track( 0 );
if( n != 0 ) {
	alert( menu.GetText( n ) );
}
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
