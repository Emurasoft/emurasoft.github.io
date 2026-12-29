# Editor\_GetMargin

Retrieves the margin size. You can use this inline function or explicitly send
the [EE\_GET\_MARGIN](../message/ee_get_margin)
message.

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

Returns the currently selected margin size. If the normal line margin size
and the quoted line margin size are different, the larger margin will be
returned. If lines are wrapped by the window size, the return value will
depend on the current window size.

If lines are not wrapped, the return value is not a margin. It depends on the widest line displayed so far.

## Examples

The following example displays the number of characters after which lines are wrapped. Use it when lines are wrapped.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"The margin is %Iu characters.", Editor_GetMargin( hwndView ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
