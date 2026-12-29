# Editor\_GetUnicodeName

Retrieves the Unicode name of the specified character or string. You can use this inline function or explicitly send the [EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) message.

```cpp
int Editor_GetUnicodeName( HWND hwnd, LPWSTR pBuf, int cchBuf, LPCWSTR pstrSrc, int cchSrc );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pBuf`

Specifies the pointer to the buffer to retrieve the Unicode name.

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL.

`pstrSrc`

Specifies the source character or string.

`cchSrc`

Specifies the number of characters specified in `pstrSrc`. If -1 is specified, `pstrSrc` must be null-terminated, and its length is used.

## Return Values

If `cchBuf` is zero, the return value is the required size, in characters,
for a buffer that can receive the text, including the terminating NULL. If `cchBuf` is not zero, the return value is the number of characters copied to the buffer, not including the terminating NULL. The return value is 0 if `pstrSrc` is NULL.

## Examples

The following example displays the Unicode names of the selected characters.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	WCHAR szName[1024] = { 0 };
	Editor_GetUnicodeName( hwndView, szName, _countof( szName ), buf.data(), -1 );
	MessageBoxW( hwndView, szName, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 19.1 or later.
