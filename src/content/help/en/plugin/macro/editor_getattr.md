# Editor\_GetAttr

Retrieves the configurations and attributes at the specified position. You can use this inline function or explicitly send the [EE\_GET\_ATTR](../message/ee_get_attr)
message.

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pAI`

Pointer to the [ATTR\_INFO](../structure/attr_info) structure.

## Return Values

The return value is TRUE if succeeded, or FALSE if failed.

## Examples

The following example displays whether the cursor is in a comment.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	ATTR_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ai.ptLogical );
	ai.nFlags = AI_NEED_ALL;
	if( Editor_GetAttr( hwndView, &ai ) ){
		MessageBoxW( hwndView, ( ai.nAttr & ATTR_COMMENT ) ? L"This is a comment." : L"This is not a comment.", L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
