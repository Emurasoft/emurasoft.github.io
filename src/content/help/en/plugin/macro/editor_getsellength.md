# Editor\_GetSelLength

Retrieves the length of the selected text. You can use this inline function or explicitly send the [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) message.

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nMaxLen`

Specifies the maximum length. If the length exceeds this value, this value is returned. If this parameter is 0 or omitted, the length is not limited. With multiple selections, the return value can be larger than this value. In Fast View mode, if more than 67,108,864 characters are selected, this value is returned, so the return value is 0 if this parameter is 0.

## Return Values

The return value is the length of the selected text.

## Examples

The following example displays the number of selected characters on the status bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are selected.", Editor_GetSelLength( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 26.1 or later.
