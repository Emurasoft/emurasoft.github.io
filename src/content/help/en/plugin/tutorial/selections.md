# Working with Selections (Tutorial)

The user can select one part of the text, several parts, or a box. This page shows how a plug-in works with all of these. {{win}}

## What Is Selected

[`Editor_GetSelTypeEx`](../macro/editor_getseltypeex) returns the kind of selection.

| Selection | Test | Text of `Editor_GetSelTextW` |
| --- | --- | --- |
| Characters or lines | `SEL_TYPE_CHAR`, `SEL_TYPE_LINE` | The selected text |
| Box | `SEL_TYPE_BOX` | One line for each line of the box |
| Several selections | `SEL_TYPE_MULTI` | The text of each selection, with a newline behind each one if the **Always insert newlines when copying multiple selections** check box is selected (default) |

Compare the first three types with `( nType & SEL_TYPE_MASK )`. `SEL_TYPE_MULTI` is a flag, so test it with `&`.

## Replace Each Selection

[`Editor_InsertW`](../macro/editor_insertw) changes all selections at once:

- A string without a newline replaces each of the selections.
- If the string has as many lines as there are selections, each selection gets one line. In a box, each line of the box gets one line.

The following example selects a box in the first three lines, and replaces it.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// Selects the columns 2 to 4 of the first three lines (the first column is 0).
	POINT_PTR pt = { 2, 0 };
	Editor_SetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_BOX | SEL_TYPE_KEYBOARD );
	pt = { 5, 2 };
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );

	Editor_InsertW( hwndView, L"X\nY\nZ", true );   // one line of the string for each line of the box
}
```

A box is a rectangle on the screen, so the example uses display coordinates (`POS_VIEW`).

## Change Each Selection with Your Own Function

If you want to change each selection separately, read the positions first. This example writes a number and brackets around each selection.

```cpp
// One selection, from start to end
struct CSel { POINT_PTR ptStart, ptEnd; };

// Returns the positions of all selections, from the first one to the last one. The vector is empty if nothing or a box is selected.
static std::vector<CSel> GetSelections( HWND hwndView )
{
	std::vector<CSel> aSel;
	const int nType = Editor_GetSelTypeEx( hwndView, FALSE );
	if( nType & SEL_TYPE_MULTI ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		for( UINT_PTR i = 0; i < nCount; i++ ){
			SEL_INFO si = { 0 };
			si.cbSize = sizeof( si );
			if( Editor_GetMultiSel( hwndView, i, &si ) )  aSel.push_back( { si.ptStart, si.ptEnd } );
		}
	}
	else if( ( nType & SEL_TYPE_MASK ) == SEL_TYPE_CHAR || ( nType & SEL_TYPE_MASK ) == SEL_TYPE_LINE ){
		CSel sel;
		Editor_GetSelStart( hwndView, POS_LOGICAL_W, &sel.ptStart );
		Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &sel.ptEnd );
		aSel.push_back( sel );
	}
	return aSel;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::vector<CSel> aSel = GetSelections( hwndView );
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );
	for( size_t i = aSel.size(); i-- > 0; ){   // from the last one to the first one
		POINT_PTR pt = aSel[i].ptStart;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		pt = aSel[i].ptEnd;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );

		const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
		std::vector<WCHAR> buf( nSize + 1 );
		Editor_GetSelTextW( hwndView, nSize, buf.data() );
		const std::wstring str = L"[" + std::to_wstring( i + 1 ) + L":" + buf.data() + L"]";
		Editor_InsertW( hwndView, str.c_str(), true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
}
```

- The loop begins with the last selection, so a change does not move the selections that are still to be changed.
- The fields of [`SEL_INFO`](../structure/sel_info) are logical coordinates (`POS_LOGICAL_W`).
- `EI_COMBINE_HISTORY` combines the changes. One Undo restores the text.
- `GetSelections` ignores a box. Read the text of a box with `Editor_GetSelTextW`, change its lines, and write them with `Editor_InsertW`.

## Select All Matches

`FLAG_FIND_SELECT_ALL` selects everything that a search finds. The following example selects all numbers of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	if( Editor_FindW( hwndView, FLAG_FIND_SELECT_ALL | FLAG_FIND_REG_EXP, L"\\d+" ) ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu numbers are selected.", nCount );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

## See Also

- [Positions in the Text (Tutorial)](positions)
- [Undo and Many Changes (Tutorial)](undo)
- [Editor\_GetMultiSel](../macro/editor_getmultisel)
- [Editor\_SetMultiSel](../macro/editor_setmultisel)
- [Editor\_SetSelTypeEx](../macro/editor_setseltypeex)
