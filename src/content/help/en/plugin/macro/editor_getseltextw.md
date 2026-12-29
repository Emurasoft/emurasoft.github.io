# Editor\_GetSelTextW

Retrieves the selected Unicode text. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) message.

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

Specifies the maximum number of characters in words to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in words,
for a buffer that can receive the text. If `nBufferSize` is not zero, the
return value is not used.

## Examples

The following example converts the selected text to a string without the spaces and tabs at both ends.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	StrTrimW( buf.data(), L" \t" );
	Editor_InsertW( hwndView, buf.data() );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
