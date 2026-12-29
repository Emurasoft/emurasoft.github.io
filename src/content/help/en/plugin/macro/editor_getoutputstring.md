# Editor\_GetOutputString

Retrieves the text in the Output Bar. You can use this inline function or explicitly send the [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string)
message.

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL character.

`pBuf`

Specifies the pointer to the buffer that receives the text.

## Return Values

If `cchBuf` is 0 or `pBuf` is NULL, the return value is the size of the buffer, in characters including the terminating NULL character, needed to receive the text. Otherwise, the return value is the number of characters copied, including the terminating NULL character. The return value is 0 if the Output Bar has not been created.

## Examples

The following example inserts the text of the Output bar into the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT cch = Editor_GetOutputString( hwndView, 0, NULL );
	if( cch <= 1 )  return;   // the Output bar is empty or it was not opened yet
	std::vector<WCHAR> buf( cch );
	Editor_GetOutputString( hwndView, cch, buf.data() );
	Editor_InsertW( hwndView, buf.data() );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
