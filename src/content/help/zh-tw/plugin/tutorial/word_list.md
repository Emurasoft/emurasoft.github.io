# 在游標處顯示清單 (教學)

本頁說明外掛程式如何在游標下方顯示清單，並插入使用者選擇的項目。此範例會自動完成單字：它會顯示文件中以游標前面的字母開頭的所有單字。 {{win}}

## 類別

請將下列成員加入 `CMyFrame` 類別，並刪除類別中原有的 `PreTranslateMessage` 函式：

```cpp
HWND m_hwndList = NULL;
size_t m_nPrefix = 0;
void CloseList();
void InsertWord( HWND hwndView );
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

## 程式碼

`GetLine` 函式位於[處理行 (教學)](lines)。

```cpp
#include <algorithm>
#include <set>

static bool IsWordChar( WCHAR ch )
{
	return iswalnum( ch ) || ch == L'_';
}

// 傳回單字在游標前面的部分。
static std::wstring GetPrefix( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	size_t i = str.length();
	while( i > 0 && IsWordChar( str[i - 1] ) )  i--;
	return str.substr( i );
}

// 依字母順序傳回文件中以該字首開頭的所有單字。
static std::set<std::wstring> FindWords( HWND hwndView, const std::wstring& strPrefix )
{
	std::set<std::wstring> words;
	const UINT_PTR nLines = min( Editor_GetLines( hwndView, POS_LOGICAL_W ), (UINT_PTR)20000 );   // 足以快速得到結果
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		for( size_t i = 0; i < str.length(); ){
			size_t j = i;
			while( j < str.length() && IsWordChar( str[j] ) )  j++;
			if( j - i > strPrefix.length() && str.compare( i, strPrefix.length(), strPrefix ) == 0 )  words.insert( str.substr( i, j - i ) );
			i = max( j, i + 1 );
		}
	}
	return words;
}

void CMyFrame::CloseList()
{
	if( m_hwndList != NULL )  DestroyWindow( m_hwndList );
	m_hwndList = NULL;
}

void CMyFrame::InsertWord( HWND hwndView )
{
	const LRESULT i = SendMessageW( m_hwndList, LB_GETCURSEL, 0, 0 );
	std::wstring str;
	if( i != LB_ERR ){
		str.resize( SendMessageW( m_hwndList, LB_GETTEXTLEN, i, 0 ) );
		SendMessageW( m_hwndList, LB_GETTEXT, i, (LPARAM)str.data() );
	}
	CloseList();
	if( str.length() > m_nPrefix )  Editor_InsertW( hwndView, str.c_str() + m_nPrefix, true );   // 只插入尚未輸入的部分
}

void CMyFrame::OnCommand( HWND hwndView )
{
	CloseList();
	const std::wstring strPrefix = GetPrefix( hwndView );
	const std::set<std::wstring> words = FindWords( hwndView, strPrefix );
	if( strPrefix.empty() || words.empty() ){
		Editor_SetStatusW( hwndView, L"There is no word to insert." );
		return;
	}
	m_nPrefix = strPrefix.length();

	// 游標下方的位置
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;
	Editor_ViewToDev( hwndView, &pt, &ptDev );
	POINT ptScreen = { (LONG)ptDev.x, (LONG)ptDev.y };
	ClientToScreen( hwndView, &ptScreen );

	const int cx = MulDiv( 200, GetDpiForWindow( hwndView ), 96 );
	m_hwndList = CreateWindowExW( WS_EX_NOACTIVATE | WS_EX_TOOLWINDOW, L"LISTBOX", NULL, WS_POPUP | WS_BORDER | WS_VSCROLL | LBS_NOTIFY,
		ptScreen.x, ptScreen.y, cx, 100, m_hWnd, NULL, NULL, NULL );
	if( m_hwndList == NULL )  return;
	SendMessageW( m_hwndList, WM_SETFONT, (WPARAM)GetStockObject( DEFAULT_GUI_FONT ), FALSE );
	for( const std::wstring& str : words )  SendMessageW( m_hwndList, LB_ADDSTRING, 0, (LPARAM)str.c_str() );
	SendMessageW( m_hwndList, LB_SETCURSEL, 0, 0 );

	const int cyItem = (int)SendMessageW( m_hwndList, LB_GETITEMHEIGHT, 0, 0 );
	const int nItems = (int)min( words.size(), (size_t)10 );
	SetWindowPos( m_hwndList, HWND_TOP, 0, 0, cx, cyItem * nItems + 2, SWP_NOMOVE | SWP_NOACTIVATE | SWP_SHOWWINDOW );
}

// 檢視保有焦點，因此清單的按鍵會先傳送到這裡。
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( m_hwndList == NULL )  return FALSE;

	switch( pMsg->message ){
	case WM_KEYDOWN:
		if( pMsg->hwnd != hwndView )  return FALSE;
		switch( pMsg->wParam ){
		case VK_UP:
		case VK_DOWN:
		case VK_PRIOR:
		case VK_NEXT:
			SendMessageW( m_hwndList, WM_KEYDOWN, pMsg->wParam, pMsg->lParam );
			return TRUE;   // 文件的游標不會移動
		case VK_RETURN:
		case VK_TAB:
			InsertWord( hwndView );
			return TRUE;
		case VK_ESCAPE:
			CloseList();
			return TRUE;
		case VK_SHIFT:
		case VK_CONTROL:
			return FALSE;
		}
		CloseList();   // 其他按鍵會關閉清單，並執行原本的作用
		return FALSE;

	case WM_LBUTTONDOWN:
		if( pMsg->hwnd == m_hwndList ){
			const LRESULT n = SendMessageW( m_hwndList, LB_ITEMFROMPOINT, 0, pMsg->lParam );
			if( HIWORD( n ) == 0 ){
				SendMessageW( m_hwndList, LB_SETCURSEL, LOWORD( n ), 0 );
				InsertWord( hwndView );
				return TRUE;
			}
			return FALSE;   // 例如捲軸
		}
		CloseList();
		return FALSE;
	}
	return FALSE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_KILL_FOCUS | EVENT_SCROLL | EVENT_DOC_SEL_CHANGED | EVENT_CLOSE_FRAME ) )  CloseList();
}
```

若要試用，請在組態屬性的 [**鍵盤** 頁面](../../dlg/properties/keyboard/index)中為外掛程式指定按鍵。輸入單字的前幾個字母，然後按下該按鍵。

| 按鍵 | 結果 |
| --- | --- |
| UP、DOWN、PAGE UP、PAGE DOWN | 選取其他單字。 |
| ENTER、TAB 或按一下 | 插入單字。 |
| ESC | 關閉清單。 |
| 其他按鍵 | 關閉清單，並執行按鍵原本的作用。 |

## 運作方式

- 清單不可以取得焦點，否則使用者就無法繼續輸入。因此，視窗具有 `WS_EX_NOACTIVATE` 樣式，並使用 `SWP_NOACTIVATE` 顯示。
- 因為文字檢視保有焦點，所以也會收到按鍵。`PreTranslateMessage` 會最先收到這些按鍵，並將方向鍵傳送到清單。如果此函式傳回 TRUE，EmEditor 就不會處理該按鍵。
- 在清單中按一下時，訊息也會傳送到 `PreTranslateMessage`，因為清單屬於同一個執行緒。
- [`Editor_ViewToDev`](../macro/editor_viewtodev) 會計算游標在視窗中的位置。接著，`ClientToScreen` 會計算在螢幕上的位置。
- 如果使用者切換到其他視窗、捲動或選擇其他文件，清單的位置就不正確，因此 `OnEvents` 會關閉清單。
- 插入的不是整個單字，而只是尚未輸入的部分。
- 為了在大型檔案中也能立即開啟清單，此範例只搜尋前 20,000 行。

## 製作您自己的清單

- 使用您自己的檔案填入清單，例如客戶的名稱。
- 使用者輸入特定字元時開啟清單。請參閱[回應輸入的字元 (教學)](typing)。
- 如果清單很短，使用者不需要篩選，使用功能表比較簡單。請參閱[詢問使用者 (教學)](ask_user)。
- 在螢幕底部時，請將清單顯示在該行的上方。`MonitorFromPoint` 和 `GetMonitorInfo` 會傳回螢幕的大小。
- 使用深色模式的色彩。請參閱[深色模式和高解析度 (教學)](dark_mode)。

## 另請參閱

- [處理按鍵 (教學)](keys)
- [回應輸入的字元 (教學)](typing)
- [文字中的位置 (教學)](positions)
- [自訂列 (教學)](custom_bar)
