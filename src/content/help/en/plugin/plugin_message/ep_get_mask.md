# EP\_GET\_MASK

Retrieves mask color for the plug-in button on a toolbar.

```
EP_GET_MASK
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the EmEditor frame window or a dialog box such as the Plug-ins Settings dialog box.

`flags`

Specifies the bitmap color depth for a bitmap to retrieve. EmEditor currently sends only BITMAP\_24BIT\_COLOR.

| Value | Meaning |
| --- | --- |
| BITMAP\_24BIT\_COLOR | 24bit color (true color) bitmap |
| BITMAP\_256\_COLOR | 256 color bitmap |

## Return Values

You must return a mask color for the plug-in button on a toolbar as an RGB(
r, g, b ) value. A mask color on the bitmap will be replaced with the
background color of a toolbar. A mask color for a large bitmap must be the
same as a mask color for a small bitmap. Currently, you cannot specify a mask
color for 16 color bitmaps. If the return value is zero, EmEditor will use
RGB(192,192,192) as a default mask color.

If you use the [framework](../framework/index), do not handle this message. Set `_MASK_TRUE_COLOR` in your class instead. See [CETLFrame Member Variables](../member_variables/index).
