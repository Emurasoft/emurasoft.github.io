# Asking the User (Tutorial)

If a plug-in needs an answer, it does not always need its own dialog box. {{win}}

## Yes or No

The following example deletes all empty lines after a question. If text is selected, the command deletes only the empty lines in the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nResult = MessageBoxW( m_hWnd, L"Delete all empty lines?", L"My Plug-in", MB_YESNOCANCEL | MB_ICONQUESTION );
	if( nResult == IDYES ){
		Editor_ExecCommand( hwndView, EEID_REMOVE_EMPTY_LINES );
	}
}
```

Use `m_hWnd` as the owner of the message box. Then the box stays in front of the window of EmEditor, and the user cannot change the text until it is closed.

## A Menu at the Cursor

A menu is quick to use, because the user can select an item with one key.

The following example inserts the date, the time, or the name of the user.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// the position of the cursor on the screen
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;   // below the line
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
		return;   // 0: the user closed the menu
	}
	Editor_InsertW( hwndView, sz );
}
```

## Select a File

The following example inserts the text of a file that the user selects.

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
	if( !GetOpenFileNameW( &ofn ) )  return;   // the user canceled the dialog box

	Editor_InsertFileW( hwndView, NULL, szPath );
}
```

`OFN_NOCHANGEDIR` is important. Without it, the dialog box changes the current folder of EmEditor.

## Other Ways

- To ask for a text or for several values, make a dialog box. See [Dialog Box for the Properties (Tutorial)](dialog).
- To let the user edit a longer text, open a tab. See [Text in a Temporary Document (Tutorial)](temporary).
- To show information without a question, use the status bar or the **Output** bar. See [Displaying Messages and Results (Tutorial)](output).

## See Also

- [Editor\_ViewToDev](../macro/editor_viewtodev)
- [Editor\_ShowTip](../macro/editor_showtip)
- [Editor\_InsertFileW](../macro/editor_insertfilew)
- [Several Commands in One Plug-in (Tutorial)](several_commands)
- [A List at the Cursor (Tutorial)](word_list)
