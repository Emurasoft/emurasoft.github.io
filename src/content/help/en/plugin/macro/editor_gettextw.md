# Editor\_GetTextW

Retrieves the document text. If the document contains more than `0x7fffffff` UTF-16 code units, the text is truncated to that length. In Fast View mode, such a document is not retrieved, and the return value is 0. You can use this inline function or explicitly send the [EE\_GET\_TEXTW](../message/ee_get_textw) message.

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

The capacity of the buffer, in `WCHAR` elements, including space for the terminating null character.

`szBuffer`

A pointer to the buffer that receives the document text.

## Return Values

If `nBufferSize` is 0, returns the required buffer size, in `WCHAR` elements, including the terminating null character. If the document contains more than `0x7fffffff` UTF-16 code units, the return value is `0x80000000` (0 in Fast View mode).

If `nBufferSize` is not 0, returns the number of `WCHAR` elements copied to the buffer. This number includes the terminating null character, but not in Fast View. The copied text always ends with a null character, so use `wcslen()` to get its length. If the buffer is too small, the text is truncated. In Version 26.5.3 and earlier, the return value is 0 and the text is not complete in this case, except in Fast View mode.

Returns zero if an error occurs, or if the document is being opened or saved or a CSV validation is running.

## Examples

The following example retrieves the text of the document and displays the number of characters.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// Retrieve the size of the buffer first. It includes the terminating null character.
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	if( nSize == 0 )  return;
	std::vector<WCHAR> buf( nSize );
	if( Editor_GetTextW( hwndView, nSize, buf.data() ) == 0 )  return;

	WCHAR sz[80];
	swprintf_s( sz, L"The document has %Iu characters, including newlines.", wcslen( buf.data() ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 26.2.7 or later.
