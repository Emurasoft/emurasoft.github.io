# Editor\_IsCharHalfOrFull

Determines whether a specified character expressed as a (1) UTF-16 character value or (2) scalar value is a half-width or full-width
character. (3) It can also count the total widths of the specified string. You can use this inline function or explicitly send the
[EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) message.

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`ch`

(1) The Unicode character to be queried expressed as a UTF-16 character value.

`nScalar`

(2) The Unicode character to be queried expressed as a scalar value.

`pStr`

(3) The UTF-16 string to be queried. A tab counts as 1.

`cchStr`

(3) The length of the string in UTF-16 characters to be queried.

## Return Values

(1) Returns 1 if `ch` is a halfwidth character, or returns 2 if `ch` is a fullwidth or a high or low surrogate character. It may return 0 if the specified character does not advance the character position.

(2) Returns 1 if `nScalar` is a halfwidth character, or returns 2 if `nScalar` is a fullwidth character. It may return 0 if the specified character does not advance the character position.

(3) Returns the total number of widths of the specified string and length.

## Examples

The following example displays the width of the character at the cursor position.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	if( (UINT_PTR)pt.x + 1 >= gli.cch )  return;   // the end of the line, or behind it (Virtual Space)

	WCHAR sz[80];
	swprintf_s( sz, L"The width is %d.", Editor_IsCharHalfOrFull( hwndView, buf[pt.x] ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
