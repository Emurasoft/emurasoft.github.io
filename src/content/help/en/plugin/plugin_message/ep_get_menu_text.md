# EP\_GET\_MENU\_TEXT

Retrieves the plug-in menu item text.

```
EP_GET_MENU_TEXT
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## Parameters

`hwndParent`

The window handle of the EmEditor frame window or a dialog box. This value can be NULL.

`cch`

Specifies the maximum number of characters to copy to the buffer, including
the NULL character.

`szText`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size for a buffer that can receive the
text.

## Remarks

EmEditor sends this message when the [GetMenuTextID](../exports/index) export function returns zero.

If you use the [framework](../framework/index), do not handle this message. Set `_IDS_MENU` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

For an example without the framework, see [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).
