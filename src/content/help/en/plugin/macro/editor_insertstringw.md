# Editor\_InsertStringW

Inserts a Unicode string into the current cursor position. This may overwrite
the existing string depending on the current Properties. You can use this inline function or explicitly send the [EE\_INSERT\_STRINGW](../message/ee_insert_stringw) message.

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szString`

Specifies the string to be inserted.

`bKeepDestReturnType`

Specifies that the destination return type (CR only, LF only or both CR and LF) should be kept. When this parameter is omitted, EmEditor keeps the return type specified in the szString parameter.

## Return Values

The return value is not used.

## Examples

The following example puts double quotation marks around the selected text. In Overwrite mode, the characters after the selection are also overwritten. To always insert the text, use [Editor\_InsertW](editor_insertw).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const std::wstring str = std::wstring( L"\"" ) + buf.data() + L"\"";
	Editor_InsertStringW( hwndView, str.c_str() );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
