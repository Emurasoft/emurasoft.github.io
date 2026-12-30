# Editor\_GetLineW

Retrieves the Unicode text on the specified line. You can use this inline function or explicitly send the
[EE\_GET\_LINEW](../message/ee_get_linew) message.

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGetLineInfo`

Pointer to the [GET\_LINE\_INFO](../structure/get_line_info) structure.

`szString`

Pointer to the buffer that will receive the text.

`hDoc`

Specifies the handle to the target document.

`yLine`

Specifies the zero-based line number of the text to retrieve. The line must exist.

`pBuf`

Pointer to the buffer that will receive the text.

`cchBuf`

Specifies the maximum number of characters to copy to the buffer specified by the `pBuf` parameter. If zero is specified,
the return value is the
required size, in characters, for the buffer that can receive the text.

`flags`

The low word of this parameter is a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_LOGICAL | Specifies that the `yLine` parameter is in logical coordinates. If this is not specified, it is in display coordinates. |
| FLAG\_WITH\_CRLF | Adds the newline characters of the line to the text. In Version 26.5.3 and earlier, CR+LF is also added to the last line of the document if FLAG\_LOGICAL is not specified. |

The high word of this parameter is ignored. The target document is specified by the `hDoc` parameter.

`byteCrLf`

This parameter is not used. Because it is passed by value, this overload cannot retrieve the newline characters of the line. To retrieve them, use the overload with the [GET\_LINE\_INFO](../structure/get_line_info) structure, and specify FLAG\_LOGICAL and FLAG\_GET\_CRLF\_BYTE in its `flags` member.

## Return Values

If `cchBuf` is zero, the return value is the required
size, in characters, for a buffer that can receive the text. If `cchBuf` is not zero, the
return value is not used.

## Examples

The following example counts the empty lines of the document. Line numbers of plug-ins begin at 0.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nEmpty = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<WCHAR> buf;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // the size of the buffer
		buf.resize( gli.cch + 1 );
		buf[0] = L'\0';
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( buf[0] == L'\0' )  nEmpty++;
	}

	WCHAR sz[80];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
