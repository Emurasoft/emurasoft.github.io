# 復原和大量變更 (教學)

如果外掛程式進行了許多變更，使用者會希望只要復原一次就能還原文字。本頁說明如何合併變更，以及如何加快變更的速度。 {{win}}

## 合併變更

`EI_COMBINE_HISTORY` 會合併所有變更，直到您將其關閉為止。`Editor_Redraw` 會停止繪製文字。最後必須將兩者都恢復原狀，即使函式提早返回也一樣。以下的小型類別會在解構函式中完成這項工作。

以下範例會為所有行加上編號。只要復原一次，就會移除所有編號。

```cpp
// 將所有變更合併為一次復原，並停止繪製，直到物件終結為止。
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

迴圈從最後一行開始。這樣一來，變更就不會移動尚未處理的行。如果您要插入或刪除行，這一點很重要。

使用 [`Editor_FindReplace`](../macro/editor_findreplace) 取代一次，本身就算作一次復原，而且比迴圈快得多。如果可以用搜尋來表示變更，請使用此函式。

## 復原和重做

外掛程式可以像其他命令一樣執行復原和重做。

以下範例會插入一個單字，如果使用者想要移除，則會再將其移除。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Draft ", true );
	if( MessageBoxW( hwndView, L"Remove the inserted text?", L"My Plug-in", MB_YESNO ) == IDYES ){
		Editor_ExecCommand( hwndView, EEID_EDIT_UNDO );
	}
}
```

## 不需要復原的文字

如果文件只用來顯示外掛程式的輸出，就不需要復原，也不需要詢問「是否要儲存變更？」。以下範例會寫入這樣的文字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, L"The log is empty.", true );
	Editor_EmptyUndoBuffer( hwndView );   // 使用者無法復原此變更
	Editor_SetModified( hwndView, bModified );
}
```

`Editor_EmptyUndoBuffer` 也會刪除使用者先前變更的記錄。請勿在使用者自己的文件中使用。

## 另請參閱

- [讀取和變更文字 (教學)](text)
- [處理行 (教學)](lines)
- [Editor\_Redraw](../macro/editor_redraw)
- [Editor\_EmptyUndoBuffer](../macro/editor_emptyundobuffer)
- [提高外掛程式的速度 (教學)](speed)
