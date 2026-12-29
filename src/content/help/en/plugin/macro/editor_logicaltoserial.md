# Editor\_LogicalToSerial

Converts the logical coordinates to the serial position. The serial position
is the zero-based index of the character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one.
You can use this inline function or explicitly send the
[EE\_LOGICAL\_TO\_SERIAL](../message/ee_logical_to_serial)
message.

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the logical coordinates to be
converted. The position must exist in the document. A position beyond the end of the line or of the document returns a wrong value.

## Return Values

Return the serial position.

## Examples

The following example displays the position of the cursor as the number of characters from the beginning of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are before the cursor.", Editor_LogicalToSerial( hwndView, &pt ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
