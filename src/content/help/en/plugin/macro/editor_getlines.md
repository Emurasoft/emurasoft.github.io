# Editor\_GetLines

Retrieves the number of the lines for the current document. You can use this inline function or explicitly send the [EE\_GET\_LINES](../message/ee_get_lines) message.

```cpp
UINT_PTR Editor_GetLines( HWND hwnd, int nLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

## Return Values

Returns the number of the lines in the document. If the last line is ended with
a return, the last line will be counted. If the text is empty, returns one.

## Examples

The following example displays the number of lines of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
