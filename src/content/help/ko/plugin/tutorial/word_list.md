# 커서 위치에 목록 표시 (튜토리얼)

이 페이지에서는 플러그 인이 커서 아래에 목록을 표시하고, 사용자가 선택한 항목을 삽입하는 방법을 보여 줍니다. 예시는 단어를 완성합니다. 커서 앞의 글자로 시작하는 단어를 문서에서 모두 찾아 표시합니다. {{win}}

## 클래스

`CMyFrame` 클래스에 다음 멤버를 추가하고, 이미 있는 `PreTranslateMessage` 함수를 삭제합니다.

```cpp
HWND m_hwndList = NULL;
size_t m_nPrefix = 0;
void CloseList();
void InsertWord( HWND hwndView );
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

## 코드

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다.

```cpp
#include <algorithm>
#include <set>

static bool IsWordChar( WCHAR ch )
{
	return iswalnum( ch ) || ch == L'_';
}

// 단어에서 커서 앞에 있는 부분을 반환합니다.
static std::wstring GetPrefix( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	size_t i = str.length();
	while( i > 0 && IsWordChar( str[i - 1] ) )  i--;
	return str.substr( i );
}

// 문서에서 접두사로 시작하는 모든 단어를 알파벳순으로 반환합니다.
static std::set<std::wstring> FindWords( HWND hwndView, const std::wstring& strPrefix )
{
	std::set<std::wstring> words;
	const UINT_PTR nLines = min( Editor_GetLines( hwndView, POS_LOGICAL_W ), (UINT_PTR)20000 );   // 빠르게 응답하기에 충분한 줄 수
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
	if( str.length() > m_nPrefix )  Editor_InsertW( hwndView, str.c_str() + m_nPrefix, true );   // 아직 입력하지 않은 부분만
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

	// 커서 아래의 위치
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

// 보기가 포커스를 유지하므로, 목록에 필요한 키가 먼저 이 함수로 옵니다.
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
			return TRUE;   // 문서의 커서는 이동하지 않음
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
		CloseList();   // 다른 키는 목록을 닫고 원래 동작을 함
		return FALSE;

	case WM_LBUTTONDOWN:
		if( pMsg->hwnd == m_hwndList ){
			const LRESULT n = SendMessageW( m_hwndList, LB_ITEMFROMPOINT, 0, pMsg->lParam );
			if( HIWORD( n ) == 0 ){
				SendMessageW( m_hwndList, LB_SETCURSEL, LOWORD( n ), 0 );
				InsertWord( hwndView );
				return TRUE;
			}
			return FALSE;   // 예를 들면 스크롤 막대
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

사용해 보려면 구성 속성의 [**키보드** 페이지](../../dlg/properties/keyboard/index)에서 플러그 인에 키를 할당하십시오. 단어의 처음 몇 글자를 입력하고 그 키를 누릅니다.

| 키 | 결과 |
| --- | --- |
| UP, DOWN, PAGE UP, PAGE DOWN | 다른 단어를 선택합니다. |
| ENTER, TAB 또는 클릭 | 단어를 삽입합니다. |
| ESC | 목록을 닫습니다. |
| 다른 키 | 목록을 닫고 평소처럼 작동합니다. |

## 작동 방식

- 목록이 포커스를 가져가면 사용자가 입력을 계속할 수 없습니다. 그래서 창에 `WS_EX_NOACTIVATE` 스타일을 지정하고, `SWP_NOACTIVATE`를 사용하여 창을 표시합니다.
- 텍스트 보기가 포커스를 유지하므로 키도 텍스트 보기로 갑니다. `PreTranslateMessage`가 키를 먼저 받아서 화살표 키를 목록으로 보냅니다. 이 함수가 TRUE를 반환하면 EmEditor는 그 키를 처리하지 않습니다.
- 목록은 같은 스레드에 속하므로 목록을 클릭한 것도 `PreTranslateMessage`로 옵니다.
- [`Editor_ViewToDev`](../macro/editor_viewtodev)는 창에서의 커서 위치를 계산합니다. 그런 다음 `ClientToScreen`이 화면에서의 위치를 계산합니다.
- 사용자가 다른 창으로 이동하거나, 스크롤하거나, 다른 문서를 선택하면 목록의 위치가 맞지 않게 되므로 `OnEvents`가 목록을 닫습니다.
- 단어 전체가 아니라 아직 입력하지 않은 부분만 삽입합니다.
- 큰 파일에서도 목록이 바로 열리도록 이 예시에서는 처음 20,000줄만 검색합니다.

## 나만의 목록을 위한 아이디어

- 고객 이름 등이 들어 있는 자신의 파일에서 목록을 채웁니다.
- 사용자가 특정 문자를 입력하면 목록을 엽니다. [입력한 문자에 반응하기 (튜토리얼)](typing)을 참조하십시오.
- 항목을 걸러 낼 필요가 없는 짧은 목록이라면 메뉴가 더 간단합니다. [사용자에게 묻기 (튜토리얼)](ask_user)을 참조하십시오.
- 화면 아래쪽에서는 목록을 줄 위에 표시합니다. `MonitorFromPoint`와 `GetMonitorInfo`를 사용하면 화면의 크기를 알 수 있습니다.
- 어두운 모드의 색을 사용합니다. [어두운 모드와 고해상도 (튜토리얼)](dark_mode)을 참조하십시오.

## 참조

- [키 처리 (튜토리얼)](keys)
- [입력한 문자에 반응하기 (튜토리얼)](typing)
- [텍스트의 위치 (튜토리얼)](positions)
- [사용자 지정 모음 (튜토리얼)](custom_bar)
