# GetText Method (PopupMenu Object)

Retrieves the text string of the menu item specified by the identifier.

### \[JavaScript\]

```javascript
strText = popupmenu.GetText( id );
```

### \[VBScript\]

```vbscript
strText = popupmenu.GetText( id )
```

## Parameters

`id`

The integer identifier of the menu item specified by the [Add Method](add).

## Remarks

If no menu item has the identifier, an error occurs.

## Examples

### \[JavaScript\]

The following example displays the text of an item.

```javascript
menu = CreatePopupMenu();
menu.Add( "Red", 1 );
menu.Add( "Blue", 2 );
alert( menu.GetText( 2 ) );
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
