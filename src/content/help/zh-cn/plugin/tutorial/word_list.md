# 光标处的列表 (教程)

本页介绍插件如何在光标下方显示列表，并插入用户选择的项目。示例用于补全单词：它显示文档中以光标前的字母开头的所有单词。 {{win}}

## 类

将以下成员添加到类 `CMyFrame` 中，并删除其中已有的函数 `PreTranslateMessage`：

```cpp
HWND m_hwndList = NULL;
size_t m_nPrefix = 0;
void CloseList();
void InsertWord( HWND hwndView );
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

## 代码

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。

```cpp
#include <algorithm>
#include <set>

static bool IsWordChar( WCHAR ch )
{
	return iswalnum( ch ) || ch == L'_';
}

// 返回单词中光标之前的部分。
static std::wstring GetPrefix( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	size_t i = str.length();
	while( i > 0 && IsWordChar( str[i - 1] ) )  i--;
	return str.substr( i );
}

// 按字母顺序返回文档中以该前缀开头的所有单词。
static std::set<std::wstring> FindWords( HWND hwndView, const std::wstring& strPrefix )
{
	std::set<std::wstring> words;
	const UINT_PTR nLines = min( Editor_GetLines( hwndView, POS_LOGICAL_W ), (UINT_PTR)20000 );   // 足以快速得到结果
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
	if( str.length() > m_nPrefix )  Editor_InsertW( hwndView, str.c_str() + m_nPrefix, true );   // 只插入缺少的部分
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

	// 光标下方的位置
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

// 焦点仍在视图上，因此用于列表的按键会先到达这里。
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
			return TRUE;   // 文档的光标不移动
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
		CloseList();   // 任何其他按键都会关闭列表，并执行其通常的操作
		return FALSE;

	case WM_LBUTTONDOWN:
		if( pMsg->hwnd == m_hwndList ){
			const LRESULT n = SendMessageW( m_hwndList, LB_ITEMFROMPOINT, 0, pMsg->lParam );
			if( HIWORD( n ) == 0 ){
				SendMessageW( m_hwndList, LB_SETCURSEL, LOWORD( n ), 0 );
				InsertWord( hwndView );
				return TRUE;
			}
			return FALSE;   // 例如滚动条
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

要试用此示例，请在配置属性的 [**键盘** 页面](../../dlg/properties/keyboard/index)上为插件分配快捷键。键入单词的前几个字母，然后按该快捷键。

| 按键 | 结果 |
| --- | --- |
| 向上键、向下键、PAGE UP、PAGE DOWN | 选择另一个单词。 |
| ENTER、TAB 或点击 | 插入单词。 |
| ESC | 关闭列表。 |
| 其他按键 | 关闭列表，并执行通常的操作。 |

## 工作原理

- 列表不能获得焦点，否则用户就无法继续键入。因此，该窗口使用样式 `WS_EX_NOACTIVATE`，并用 `SWP_NOACTIVATE` 显示。
- 焦点仍在文本视图上，因此按键也会发送到文本视图。`PreTranslateMessage` 会先收到这些按键，并将箭头键发送到列表。如果它返回 TRUE，EmEditor 就不会对该按键进行任何处理。
- 列表属于同一个线程，因此在列表中点击时，也会调用 `PreTranslateMessage`。
- [`Editor_ViewToDev`](../macro/editor_viewtodev) 计算光标在窗口中的位置。然后，`ClientToScreen` 计算在屏幕上的位置。
- 如果用户切换到其他窗口、滚动文本或选择其他文档，列表的位置就不再正确，因此 `OnEvents` 会将其关闭。
- 插入的不是整个单词，而只是缺少的部分。
- 为了在大文件中也能立即打开列表，此示例仅搜索前 20,000 行。

## 创建自己的列表时的提示

- 用你自己的文件来填充列表，例如包含客户名称的文件。
- 在用户键入特定字符时打开列表。请参阅[响应键入的字符 (教程)](typing)。
- 如果列表很短，不需要让用户筛选，使用菜单更简单。请参阅[询问用户 (教程)](ask_user)。
- 如果光标靠近屏幕底部，请在该行的上方显示列表。用 `MonitorFromPoint` 和 `GetMonitorInfo` 可以获取屏幕的大小。
- 使用深色模式的颜色。请参阅[深色模式和高分辨率 (教程)](dark_mode)。

## 另请参阅

- [处理按键 (教程)](keys)
- [响应键入的字符 (教程)](typing)
- [文本中的位置 (教程)](positions)
- [自定义分栏 (教程)](custom_bar)
