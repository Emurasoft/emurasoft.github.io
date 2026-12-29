# カーソルの位置に一覧を表示する (チュートリアル)

このページでは、カーソルの下に一覧を表示し、ユーザーが選択した項目を挿入する方法を説明します。例として、単語の入力を補完します。カーソルの前にある文字で始まる文書内の単語を、すべて一覧に表示します。 {{win}}

## クラス

`CMyFrame` クラスに次のメンバーを追加し、既にある `PreTranslateMessage` 関数を削除します。

```cpp
HWND m_hwndList = NULL;
size_t m_nPrefix = 0;
void CloseList();
void InsertWord( HWND hwndView );
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

## コード

`GetLine` 関数は、[各行を処理する (チュートリアル)](lines)にあります。

```cpp
#include <algorithm>
#include <set>

static bool IsWordChar( WCHAR ch )
{
	return iswalnum( ch ) || ch == L'_';
}

// 単語のうち、カーソルより前の部分を返す。
static std::wstring GetPrefix( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	size_t i = str.length();
	while( i > 0 && IsWordChar( str[i - 1] ) )  i--;
	return str.substr( i );
}

// 指定した文字列で始まる文書内のすべての単語を、アルファベット順に返す。
static std::set<std::wstring> FindWords( HWND hwndView, const std::wstring& strPrefix )
{
	std::set<std::wstring> words;
	const UINT_PTR nLines = min( Editor_GetLines( hwndView, POS_LOGICAL_W ), (UINT_PTR)20000 );   // すぐに結果を表示できる行数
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
	if( str.length() > m_nPrefix )  Editor_InsertW( hwndView, str.c_str() + m_nPrefix, true );   // 足りない部分だけ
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

	// カーソルの下の位置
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

// フォーカスはビューに残るため、一覧用のキーも最初にここに届く。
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
			return TRUE;   // 文書のカーソルは移動しない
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
		CloseList();   // その他のキーは、一覧を閉じてから通常どおり処理する
		return FALSE;

	case WM_LBUTTONDOWN:
		if( pMsg->hwnd == m_hwndList ){
			const LRESULT n = SendMessageW( m_hwndList, LB_ITEMFROMPOINT, 0, pMsg->lParam );
			if( HIWORD( n ) == 0 ){
				SendMessageW( m_hwndList, LB_SETCURSEL, LOWORD( n ), 0 );
				InsertWord( hwndView );
				return TRUE;
			}
			return FALSE;   // スクロール バーなど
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

試してみるには、構成のプロパティの [\[キーボード\] ページ](../../dlg/properties/keyboard/index)で、プラグインにキーを割り当てます。単語の最初の数文字を入力し、そのキーを押してください。

| キー | 結果 |
| --- | --- |
| ↑、↓、Page Up、Page Down | 別の単語を選択します。 |
| Enter、Tab、またはクリック | 単語を挿入します。 |
| Esc | 一覧を閉じます。 |
| その他のキー | 一覧を閉じ、通常どおりに動作します。 |

## コードの動作

- 一覧がフォーカスを取得すると、ユーザーは入力を続けることができません。そのため、ウィンドウに `WS_EX_NOACTIVATE` スタイルを指定し、`SWP_NOACTIVATE` を指定して表示します。
- フォーカスはビューに残るため、キー入力もビューに届きます。`PreTranslateMessage` は、それより先にキー入力を受け取り、方向キーを一覧に送ります。この関数が TRUE を返すと、EmEditor はそのキーを処理しません。
- 一覧は同じスレッドで作成されているため、一覧でのクリックも `PreTranslateMessage` に届きます。
- [`Editor_ViewToDev`](../macro/editor_viewtodev) は、ウィンドウ内のカーソルの位置を計算します。その後、`ClientToScreen` で画面上の位置を計算します。
- ユーザーが別のウィンドウに切り替えたり、スクロールしたり、別の文書を選択したりすると、一覧の位置がずれるため、`OnEvents` で一覧を閉じます。
- 単語全体ではなく、足りない部分だけを挿入します。
- 大きなファイルでも一覧をすぐに表示できるように、この例では最初の 2 万行だけを検索します。

## 独自の一覧を作成するヒント

- 顧客の名前など、独自のファイルの内容を一覧に表示できます。
- ユーザーが特定の文字を入力した時に、一覧を表示できます。[入力された文字に応答する (チュートリアル)](typing)を参照してください。
- 一覧が短く、絞り込む必要がない場合は、メニューのほうが簡単です。[ユーザーに確認や選択を求める (チュートリアル)](ask_user)を参照してください。
- カーソルが画面の下端に近い場合は、一覧を行の上に表示してください。画面のサイズは、`MonitorFromPoint` と `GetMonitorInfo` で取得できます。
- ダーク モードでは、ダーク モードの色を使用してください。[ダーク モードと高解像度に対応する (チュートリアル)](dark_mode)を参照してください。

## 関連項目

- [キー操作を処理する (チュートリアル)](keys)
- [入力された文字に応答する (チュートリアル)](typing)
- [文書内の位置を指定する (チュートリアル)](positions)
- [カスタム バーを作成する (チュートリアル)](custom_bar)
