# Undo and Many Changes (Tutorial)

If a plug-in makes many changes, the user expects that one Undo restores the text. This page shows how to combine the changes, and how to make them faster. {{win}}

## Combine the Changes

`EI_COMBINE_HISTORY` combines all changes until you turn it off. `Editor_Redraw` stops the drawing of the text. Both must be turned back at the end, also if the function returns early. A small class does this in its destructor.

The following example numbers all lines. One Undo removes all numbers.

```cpp
// Combines all changes into one Undo, and stops the drawing, until the object is destroyed.
class CBatchEdit
{
	HWND m_hwnd;
	BOOL m_bRedraw;

public:
	explicit CBatchEdit( HWND hwndView ) : m_hwnd( hwndView ), m_bRedraw( Editor_GetRedraw( hwndView ) )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CBatchEdit()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, m_bRedraw );
	}
	CBatchEdit( const CBatchEdit& ) = delete;
	CBatchEdit& operator=( const CBatchEdit& ) = delete;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CBatchEdit batch( hwndView );
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
		Editor_InsertW( hwndView, std::to_wstring( y + 1 ).c_str() );
		Editor_InsertW( hwndView, L". " );
	}
}
```

The loop begins with the last line. In this way, a change does not move the lines that are still to be changed. This is important if you insert or delete lines.

One replacement with [`Editor_FindReplace`](../macro/editor_findreplace) is already one item of Undo, and it is much faster than a loop. Use it if a search can describe the change.

## Undo and Redo

A plug-in runs Undo and Redo like any other command.

The following example inserts a word, and removes it again if the user wants that.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Draft ", true );
	if( MessageBoxW( hwndView, L"Remove the inserted text?", L"My Plug-in", MB_YESNO ) == IDYES ){
		Editor_ExecCommand( hwndView, EEID_EDIT_UNDO );
	}
}
```

## Text without Undo

If a document only shows the output of your plug-in, Undo and the question "Do you want to save the changes?" are not useful. The following example writes such a text.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, L"The log is empty.", true );
	Editor_EmptyUndoBuffer( hwndView );   // the user cannot undo the change
	Editor_SetModified( hwndView, bModified );
}
```

`Editor_EmptyUndoBuffer` also deletes the earlier changes of the user. Do not use it in the user's own documents.

## See Also

- [Reading and Changing Text (Tutorial)](text)
- [Working with Lines (Tutorial)](lines)
- [Editor\_Redraw](../macro/editor_redraw)
- [Editor\_EmptyUndoBuffer](../macro/editor_emptyundobuffer)
- [Making a Plug-in Faster (Tutorial)](speed)
