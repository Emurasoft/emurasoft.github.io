# 詢問使用者 (教學)

即使外掛程式需要使用者的回答，也不一定需要自己的對話方塊。 {{win}}

## 是或否

以下範例會先詢問使用者，然後刪除所有空行。如果選取了文字，此命令只會刪除選取範圍中的空行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nResult = MessageBoxW( m_hWnd, L"Delete all empty lines?", L"My Plug-in", MB_YESNOCANCEL | MB_ICONQUESTION );
	if( nResult == IDYES ){
		Editor_ExecCommand( hwndView, EEID_REMOVE_EMPTY_LINES );
	}
}
```

請使用 `m_hWnd` 作為訊息方塊的擁有者。這樣一來，訊息方塊會保持在 EmEditor 視窗的前面，而且在關閉訊息方塊之前，使用者無法變更文字。

## 游標處的功能表

功能表使用起來很快速，因為使用者只要按一個按鍵就可以選擇項目。

以下範例會插入日期、時間或使用者名稱。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 游標在螢幕上的位置
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;   // 在該行的下方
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
		return;   // 0：使用者關閉了功能表
	}
	Editor_InsertW( hwndView, sz );
}
```

## 選擇檔案

以下範例會插入使用者所選檔案的文字。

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
	if( !GetOpenFileNameW( &ofn ) )  return;   // 使用者取消了對話方塊

	Editor_InsertFileW( hwndView, NULL, szPath );
}
```

`OFN_NOCHANGEDIR` 很重要。如果沒有指定，對話方塊會變更 EmEditor 目前的資料夾。

## 其他方式

- 若要詢問文字或多個值，請建立對話方塊。請參閱[屬性的對話方塊 (教學)](dialog)。
- 若要讓使用者編輯較長的文字，請開啟索引標籤。請參閱[臨時文件中的文字 (教學)](temporary)。
- 若要顯示資訊而不詢問使用者，請使用狀態列或 **輸出列**。請參閱[顯示訊息和結果 (教學)](output)。

## 另請參閱

- [Editor\_ViewToDev](../macro/editor_viewtodev)
- [Editor\_ShowTip](../macro/editor_showtip)
- [Editor\_InsertFileW](../macro/editor_insertfilew)
- [在一個外掛程式中提供多個命令 (教學)](several_commands)
- [在游標處顯示清單 (教學)](word_list)
