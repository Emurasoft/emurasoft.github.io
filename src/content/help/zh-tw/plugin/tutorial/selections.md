# 處理選取範圍 (教學)

使用者可以選取文字的一個部分、多個部分，或使用垂直選取來選取矩形區域。本頁說明外掛程式如何處理所有這些選取範圍。 {{win}}

## 選取了什麼

[`Editor_GetSelTypeEx`](../macro/editor_getseltypeex) 會傳回選取範圍的類型。

| 選取範圍 | 檢查 | `Editor_GetSelTextW` 的文字 |
| --- | --- | --- |
| 字元或行 | `SEL_TYPE_CHAR`, `SEL_TYPE_LINE` | 選取的文字 |
| 垂直選取 | `SEL_TYPE_BOX` | 垂直選取範圍的每一行各為一行 |
| 多重選取 | `SEL_TYPE_MULTI` | 依序為每個選取範圍的文字；如果勾選了 **複製多個選取範圍時總是插入換行** 核取方塊 (預設)，每段文字之後都有換行字元 |

請使用 `( nType & SEL_TYPE_MASK )` 比較前三種類型。`SEL_TYPE_MULTI` 是旗標，因此請使用 `&` 檢查。

## 取代每個選取範圍

[`Editor_InsertW`](../macro/editor_insertw) 會一次變更所有選取範圍：

- 不含換行字元的字串會取代每一個選取範圍。
- 如果字串的行數與選取範圍的數目相同，每個選取範圍會分別取得一行。如果是垂直選取，選取範圍的每一行會分別取得一行。

以下範例會在前三行中進行垂直選取，然後取代選取的文字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 選取前三行的第 2 到 4 欄（第一欄為 0）。
	POINT_PTR pt = { 2, 0 };
	Editor_SetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_BOX | SEL_TYPE_KEYBOARD );
	pt = { 5, 2 };
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );

	Editor_InsertW( hwndView, L"X\nY\nZ", true );   // 字串的每一行對應垂直選取範圍的每一行
}
```

垂直選取範圍是螢幕上的矩形，因此此範例使用顯示座標 (`POS_VIEW`)。

## 使用您自己的函式變更每個選取範圍

如果要分別變更每個選取範圍，請先讀取位置。以下範例會為每個選取範圍加上編號和括弧。

```cpp
// 一個選取範圍，從開始到結束
struct CSel { POINT_PTR ptStart, ptEnd; };

// 依序傳回所有選取範圍的位置，從第一個到最後一個。如果沒有選取任何內容，或使用垂直選取，則 vector 是空的。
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
	for( size_t i = aSel.size(); i-- > 0; ){   // 從最後一個到第一個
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

- 迴圈從最後一個選取範圍開始，因此變更不會移動尚未處理的選取範圍。
- [`SEL_INFO`](../structure/sel_info) 的欄位是邏輯座標 (`POS_LOGICAL_W`)。
- `EI_COMBINE_HISTORY` 會合併所有變更。只要復原一次，就能還原文字。
- `GetSelections` 會忽略垂直選取。請使用 `Editor_GetSelTextW` 讀取垂直選取的文字，變更其中的各行，然後使用 `Editor_InsertW` 寫入。

## 選取所有相符項目

`FLAG_FIND_SELECT_ALL` 會選取搜尋到的所有項目。以下範例會選取文件中的所有數字。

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

## 另請參閱

- [文字中的位置 (教學)](positions)
- [復原和大量變更 (教學)](undo)
- [Editor\_GetMultiSel](../macro/editor_getmultisel)
- [Editor\_SetMultiSel](../macro/editor_setmultisel)
- [Editor\_SetSelTypeEx](../macro/editor_setseltypeex)
