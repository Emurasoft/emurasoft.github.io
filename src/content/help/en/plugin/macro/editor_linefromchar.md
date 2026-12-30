# Editor\_LineFromChar

Retrieves the index of the line that contains the specified character index
(the serial position). A character index is the zero-based index of the
character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one. You can use this inline function or explicitly send the
[EE\_LINE\_FROM\_CHAR](../message/ee_line_from_char)
message.

```cpp
UINT_PTR Editor_LineFromChar( HWND hwnd, int nLogical, UINT_PTR nSerialIndex );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogical`

Specify one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

`nSerialIndex`

Specifies the character index of the character contained in the line whose
number is to be retrieved. If this parameter is -1, EE\_LINE\_FROM\_CHAR
retrieves the line number of the current line (the line containing the
cursor).

## Return Values

The return value is the zero-based line number of the line containing the
character index specified by `nSerialIndex`. In Version 26.5.3 and earlier, lines hidden by a filter are counted in Fast View mode even in the display coordinates.

## Examples

The following example displays the number of the line that contains the 1,000th character of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// Both numbers begin at 0.
	const UINT_PTR y = Editor_LineFromChar( hwndView, POS_LOGICAL_W, 999 );
	WCHAR sz[80];
	swprintf_s( sz, L"The 1,000th character is on line %Iu.", y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
