# Positions in the Text (Tutorial)

A position is a `POINT_PTR` with the column in `x` and the line in `y`. Both begin at 0. In [macros](../../macro/index), they begin at 1. {{win}}

## Kinds of Coordinates

| Coordinates | Constant | Meaning |
| --- | --- | --- |
| Logical | `POS_LOGICAL_W` | The line and the character in the document. Wrapped lines do not matter. Use this one for the text itself. |
| Display | `POS_VIEW` | The line and the column on the screen. Each part of a wrapped line is a line, and a tab has several columns. |
| Device | | The pixels in the window. |

The functions [`Editor_LogicalToView`](../macro/editor_logicaltoview), [`Editor_ViewToLogical`](../macro/editor_viewtological), [`Editor_ViewToDev`](../macro/editor_viewtodev), and [`Editor_DevToView`](../macro/editor_devtoview) convert one kind to another. [`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) returns the number of characters from the beginning of the document.

`x` counts UTF-16 units. An emoji and some rare characters have two units, so do not put the cursor between them.

## Read the Cursor Position

The following example displays the position of the cursor. Positions of plug-ins begin at 0, so the example adds 1.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## Move the Cursor

The following example moves the cursor to the beginning of the last line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

## Read the Selection

The following example displays the first and the last line of the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // the selection ends with the newline of the previous line
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## Large Files

In a large file, lines and columns can be greater than 2 billion. Use the types `INT_PTR`, `UINT_PTR`, and `POINT_PTR` for lines and positions, not `int`.

## See Also

- [Working with Lines (Tutorial)](lines)
- [Editor\_GetCaretPos](../macro/editor_getcaretpos)
- [POINT\_PTR](../structure/point_ptr)
- [Working with Selections (Tutorial)](selections)
- [Terms in the Plug-in Reference](../terms)
