# Editor\_GetWord

Retrieves a word at the cursor position. You can use this inline function or explicitly send the [EE\_GET\_WORD](../message/ee_get_word) message.

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

Specifies the maximum number of characters in characters to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size, in characters including the terminating NULL character, for a buffer that can receive the text. If `nBufferSize` is smaller than this size, the buffer does not receive the whole word, and it can be empty. In Version 26.5.3 and earlier, if text is selected in Fast View mode, the selected text is retrieved instead of the word.

## Examples

The following example displays the word at the cursor position.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetWord( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // no word
	std::vector<WCHAR> buf( nSize );
	Editor_GetWord( hwndView, nSize, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 10.00 or later.
