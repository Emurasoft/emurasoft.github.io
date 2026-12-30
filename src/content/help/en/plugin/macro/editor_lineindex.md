# Editor\_LineIndex

Retrieves the character index of the first character of a specified line in
EmEditor. A character index is the zero-based index of the character from the
beginning of the edit control. You can use this inline function or explicitly send
the [EE\_LINE\_INDEX](../message/ee_line_index)
message.

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bLogical`

Specifies TRUE if the line number is by the logical coordinates. Specifies
FALSE if the line number is by the display coordinates.

`yLine`

Specifies the zero-based line number. A value of -1 specifies the current
line number (the line that contains the cursor). If -1 is specified, the logical line that contains the cursor is used regardless of `bLogical`.

## Return Values

The return value is the character index of the line specified in the `yLine` parameter. In Version 26.5.3 and earlier, lines hidden by a filter are counted in Fast View mode even in the display coordinates.

## Examples

The following example displays the position of the cursor as the number of characters from the beginning of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const UINT_PTR nLineStart = Editor_LineIndex( hwndView, TRUE, pt.y );

	WCHAR sz[80];
	swprintf_s( sz, L"The line begins at %Iu, and the cursor is at %Iu.", nLineStart, nLineStart + pt.x );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
