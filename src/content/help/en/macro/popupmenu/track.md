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

## Version

Supported on EmEditor Professional Version 5.00 or later.
