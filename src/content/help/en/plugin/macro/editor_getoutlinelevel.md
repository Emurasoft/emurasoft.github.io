# Editor\_GetOutlineLevel

Retrieves the outline level for the specified logical line. You can use this inline function or explicitly send the [EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) message.

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogicalLine`

Specifies a zero-based logical line.

## Return Values

The return value is the outline level for the specified logical line. If an
error occurs, the return value will be -1. An error also occurs if the document is opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode.

## Examples

The following example displays the outline level of the current line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Level: %d", Editor_GetOutlineLevel( hwndView, pt.y ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 6.00 or later.
