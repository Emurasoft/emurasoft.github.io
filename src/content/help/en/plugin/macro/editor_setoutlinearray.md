# Editor\_SetOutlineArray

Sets the outline levels for the specified multiple lines. You can use this inline function or explicitly send the
[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) message.

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nStartLine`

Specifies the zero-based logical line where the outline levels start to be set.

`nCount`

Specifies the number of multiple lines.

`pLevelData`

Specifies an array of BYTE that specifies the outline levels. The first level is 0, and the maximum level is 31.

## Return Values

The return value is FALSE if there was no change. Otherwise, the return
value is TRUE. Documents opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode are not changed.

If the Outline bar or the outline guide of EmEditor is open, EmEditor calculates the levels itself and replaces the levels that you set.

## Examples

The following example sets the outline levels of the first four lines at once. The first line and the third line can be collapsed.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported in EmEditor Professional Version 13 or later.
