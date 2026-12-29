# EP\_GET\_BITMAP

Retrieves bitmap resource IDs for various sizes and color depths for the
plug-in displayed on a toolbar.

```
EP_GET_BITMAP
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the EmEditor frame window or a dialog box such as the Plug-ins Settings dialog box.

`flags`

Specifies the bitmap size and color depth for a bitmap to retrieve. It is a
combination of the following flags. EmEditor currently does not send BITMAP\_256\_COLOR.

| Value | Meaning |
| --- | --- |
| BITMAP\_SMALL | Small bitmap (16x16 pixels) |
| BITMAP\_LARGE | Large bitmap (24x24 pixels) |
| BITMAP\_16\_COLOR | 16 color bitmap |
| BITMAP\_24BIT\_COLOR | 24bit color (true color) bitmap |
| BITMAP\_256\_COLOR | 256 color bitmap |
| BITMAP\_DEFAULT | Default state bitmap |
| BITMAP\_DISABLED | Disabled state bitmap |
| BITMAP\_HOT | Hot state bitmap |

## Return Values

You must return a bitmap resource ID for the requested size and color
depth. If the return value is zero, EmEditor will use GetBitmapID export
function to retrieve the small 16-color bitmap.

If you use the [framework](../framework/index), do not handle this message. Set `_IDB_BITMAP`, `_IDB_16C_24`, `_IDB_TRUE_...` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

## Examples

If you do not use the framework, add these lines to the `switch` statement of `PlugInProc` in [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework). `IDB_ICON_16` and `IDB_ICON_24` are bitmaps of 16 x 16 and 24 x 24 pixels in the resource file.

```cpp
case EP_GET_BITMAP:
	return ( wParam & BITMAP_LARGE ) ? IDB_ICON_24 : IDB_ICON_16;
```
