# Editor\_SetOutlineLevel

Sets the outline level for the specified logical line. You can use this inline function or explicitly send the [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) message.

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogicalLine`

Specifies a zero-based logical line.

`nLevel`

Specifies an outline level. The first level is 0, and the maximum level is 31. To display the levels, call [`Editor_ShowOutline`](editor_showoutline) after you set them.

## Return Values

The return value is the old outline level for the specified logical line.
If an error occurs, the return value will be -1. An error also occurs if the document is opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode.

If the Outline bar or the outline guide of EmEditor is open, EmEditor calculates the levels itself and replaces the levels that you set.

## Examples

The following example makes an outline of a text: `# ` begins a section, and `## ` begins a subsection. A line can be collapsed when the level of the next line is higher.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{

	int nLevel = 0;   // the level of the text below the last heading
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[8] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );   // the beginning of the line is enough
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 0 );
			nLevel = 1;
		}
		else if( wcsncmp( sz, L"## ", 3 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 1 );
			nLevel = 2;
		}
		else {
			Editor_SetOutlineLevel( hwndView, y, nLevel );
		}
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 6.00 or later.
