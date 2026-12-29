# A List at the Cursor (Tutorial)

This page shows how a plug-in displays a list below the cursor, and inserts the item that the user selects. The example completes a word: it displays all words of the document that begin with the letters in front of the cursor. {{win}}

## Class

Add these members to the class `CMyFrame`, and delete the function `PreTranslateMessage` that is already there:

```cpp
HWND m_hwndList = NULL;
size_t m_nPrefix = 0;
void CloseList();
void InsertWord( HWND hwndView );
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

## Code

The function `GetLine` is in [Working with Lines (Tutorial)](lines).

```cpp
#include <algorithm>
#include <set>

static bool IsWordChar( WCHAR ch )
{
	return iswalnum( ch ) || ch == L'_';
}

// Returns the part of the word in front of the cursor.
static std::wstring GetPrefix( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	size_t i = str.length();
	while( i > 0 && IsWordChar( str[i - 1] ) )  i--;
	return str.substr( i );
}

// Returns all words of the document that begin with the prefix, in alphabetical order.
static std::set<std::wstring> FindWords( HWND hwndView, const std::wstring& strPrefix )
{
	std::set<std::wstring> words;
	const UINT_PTR nLines = min( Editor_GetLines( hwndView, POS_LOGICAL_W ), (UINT_PTR)20000 );   // enough for a quick answer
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
	if( str.length() > m_nPrefix )  Editor_InsertW( hwndView, str.c_str() + m_nPrefix, true );   // only the missing part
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

	// the position below the cursor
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

// The view keeps the focus, so the keys for the list come here first.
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
			return TRUE;   // the cursor of the document does not move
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
		CloseList();   // any other key closes the list, and does its normal work
		return FALSE;

	case WM_LBUTTONDOWN:
		if( pMsg->hwnd == m_hwndList ){
			const LRESULT n = SendMessageW( m_hwndList, LB_ITEMFROMPOINT, 0, pMsg->lParam );
			if( HIWORD( n ) == 0 ){
				SendMessageW( m_hwndList, LB_SETCURSEL, LOWORD( n ), 0 );
				InsertWord( hwndView );
				return TRUE;
			}
			return FALSE;   // for example the scroll bar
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

To try it, assign a key to the plug-in on the [**Keyboard** page](../../dlg/properties/keyboard/index) of Configuration Properties. Type the first letters of a word, and press the key.

| Key | Result |
| --- | --- |
| UP, DOWN, PAGE UP, PAGE DOWN | Selects another word. |
| ENTER, TAB, or a click | Inserts the word. |
| ESC | Closes the list. |
| Other keys | Close the list, and work as usual. |

## How It Works

- The list must not take the focus, or the user could not continue to type. That is why the window has the style `WS_EX_NOACTIVATE`, and is displayed with `SWP_NOACTIVATE`.
- Because the text view keeps the focus, it also gets the keys. `PreTranslateMessage` sees them first, and sends the arrow keys to the list. If it returns TRUE, EmEditor does nothing with the key.
- A click in the list also comes to `PreTranslateMessage`, because the list belongs to the same thread.
- [`Editor_ViewToDev`](../macro/editor_viewtodev) calculates the position of the cursor in the window. `ClientToScreen` then calculates the position on the screen.
- If the user goes to another window, scrolls, or selects another document, the list is at the wrong place, so `OnEvents` closes it.
- The word is not inserted as a whole, but only the part that is missing.
- The example searches only the first 20,000 lines, so that the list opens at once in a large file, too.

## Ideas for Your Own List

- Fill the list from a file of your own, for example with names of customers.
- Open the list when the user types a certain character. See [Responding to Typed Characters (Tutorial)](typing).
- For a short list that the user does not need to filter, a menu is easier. See [Asking the User (Tutorial)](ask_user).
- At the bottom of the screen, display the list above the line. `MonitorFromPoint` and `GetMonitorInfo` return the size of the screen.
- Use the colors of the dark mode. See [Dark Mode and High Resolutions (Tutorial)](dark_mode).

## See Also

- [Handling Keys (Tutorial)](keys)
- [Responding to Typed Characters (Tutorial)](typing)
- [Positions in the Text (Tutorial)](positions)
- [Custom Bar (Tutorial)](custom_bar)
