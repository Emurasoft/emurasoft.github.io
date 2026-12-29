# 询问用户 (教程)

插件需要用户作出回答时，并不总是需要自己的对话框。 {{win}}

## 是或否

下面的示例在询问用户之后删除所有空行。如果选择了文本，该命令只会删除选区中的空行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nResult = MessageBoxW( m_hWnd, L"Delete all empty lines?", L"My Plug-in", MB_YESNOCANCEL | MB_ICONQUESTION );
	if( nResult == IDYES ){
		Editor_ExecCommand( hwndView, EEID_REMOVE_EMPTY_LINES );
	}
}
```

请将 `m_hWnd` 用作消息框的所有者。这样，消息框会一直显示在 EmEditor 窗口的前面，在关闭消息框之前，用户无法更改文本。

## 光标处的菜单

用户按一个键就能选择菜单项，因此菜单使用起来很快捷。

下面的示例插入日期、时间或用户的名称。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 光标在屏幕上的位置
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;   // 该行的下方
	Editor_ViewToDev( hwndView, &pt, &ptDev );
	POINT ptScreen = { (LONG)ptDev.x, (LONG)ptDev.y };
	ClientToScreen( hwndView, &ptScreen );

	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, 1, L"&Date" );
	AppendMenuW( hMenu, MF_STRING, 2, L"&Time" );
	AppendMenuW( hMenu, MF_SEPARATOR, 0, NULL );
	AppendMenuW( hMenu, MF_STRING, 3, L"&User Name" );
	const int nID = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, ptScreen.x, ptScreen.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );

	WCHAR sz[300] = { 0 };
	DWORD cch = _countof( sz );
	switch( nID ){
	case 1:
		GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL );
		break;
	case 2:
		GetTimeFormatEx( LOCALE_NAME_USER_DEFAULT, TIME_NOSECONDS, NULL, NULL, sz, _countof( sz ) );
		break;
	case 3:
		GetUserNameW( sz, &cch );
		break;
	default:
		return;   // 0：用户关闭了菜单
	}
	Editor_InsertW( hwndView, sz );
}
```

## 选择文件

下面的示例插入用户所选文件的文本。

```cpp
#include <commdlg.h>
#pragma comment( lib, "comdlg32.lib" )

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	OPENFILENAMEW ofn = { 0 };
	ofn.lStructSize = sizeof( ofn );
	ofn.hwndOwner = m_hWnd;
	ofn.lpstrFilter = L"Text Files (*.txt)\0*.txt\0All Files (*.*)\0*.*\0";
	ofn.lpstrFile = szPath;
	ofn.nMaxFile = _countof( szPath );
	ofn.Flags = OFN_FILEMUSTEXIST | OFN_HIDEREADONLY | OFN_NOCHANGEDIR;
	if( !GetOpenFileNameW( &ofn ) )  return;   // 用户取消了对话框

	Editor_InsertFileW( hwndView, NULL, szPath );
}
```

`OFN_NOCHANGEDIR` 很重要。如果没有该标志，对话框会更改 EmEditor 的当前文件夹。

## 其他方法

- 要让用户输入文本或多个值，请创建对话框。请参阅[属性对话框 (教程)](dialog)。
- 要让用户编辑较长的文本，请打开标签页。请参阅[临时文档中的文本 (教程)](temporary)。
- 要显示信息而不进行询问，请使用状态栏或 **输出** 栏。请参阅[显示消息和结果 (教程)](output)。

## 另请参阅

- [Editor\_ViewToDev](../macro/editor_viewtodev)
- [Editor\_ShowTip](../macro/editor_showtip)
- [Editor\_InsertFileW](../macro/editor_insertfilew)
- [一个插件中的多个命令 (教程)](several_commands)
- [光标处的列表 (教程)](word_list)
