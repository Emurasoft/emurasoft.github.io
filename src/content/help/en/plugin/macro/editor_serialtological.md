# Editor\_SerialToLogical

Converts the serial position to the logical coordinates. The serial position
is the zero-based index of the character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one.
You can use this inline function or explicitly send the
[EE\_SERIAL\_TO\_LOGICAL](../message/ee_serial_to_logical)
message.

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nSerial`

Specifies a serial position to be converted. If the position is beyond the end of the text, the coordinates of the end of the text are returned.

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the converted logical
coordinates.

## Return Values

The return value is not used.

## Examples

The following example selects the 10 characters after the 100th character of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_SerialToLogical( hwndView, 100, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SerialToLogical( hwndView, 110, &pt );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
