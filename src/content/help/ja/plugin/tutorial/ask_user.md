# ユーザーに確認や選択を求める (チュートリアル)

プラグインでユーザーの回答が必要な場合でも、独自のダイアログ ボックスが必要になるとは限りません。 {{win}}

## はい、いいえで確認する

次の例では、ユーザーに確認してから、すべての空の行を削除します。文字列が選択されている場合、このコマンドは選択範囲内の空の行だけを削除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nResult = MessageBoxW( m_hWnd, L"Delete all empty lines?", L"My Plug-in", MB_YESNOCANCEL | MB_ICONQUESTION );
	if( nResult == IDYES ){
		Editor_ExecCommand( hwndView, EEID_REMOVE_EMPTY_LINES );
	}
}
```

メッセージ ボックスのオーナーには、`m_hWnd` を指定してください。こうすると、メッセージ ボックスは EmEditor のウィンドウの手前に表示され、閉じるまでユーザーは文書の内容を変更できません。

## カーソルの位置にメニューを表示する

メニューでは、キーを 1 つ押すだけで項目を選択できるため、すばやく操作できます。

次の例では、日付、時刻、またはユーザーの名前を挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 画面上のカーソルの位置
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;   // 行の下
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
		return;   // 0: ユーザーがメニューを閉じた
	}
	Editor_InsertW( hwndView, sz );
}
```

## ファイルを選択する

次の例では、ユーザーが選択したファイルの内容を挿入します。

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
	if( !GetOpenFileNameW( &ofn ) )  return;   // ユーザーがダイアログ ボックスをキャンセルした

	Editor_InsertFileW( hwndView, NULL, szPath );
}
```

`OFN_NOCHANGEDIR` は重要です。指定しないと、ダイアログ ボックスによって EmEditor の現在のフォルダーが変更されます。

## その他の方法

- 文字列や複数の値の入力を求めるには、ダイアログ ボックスを作成します。[プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)を参照してください。
- 長い文字列をユーザーが編集できるようにするには、タブを開きます。[一時的な文書を使用する (チュートリアル)](temporary)を参照してください。
- 確認せずに情報を表示するだけの場合は、ステータス バーまたは \[アウトプット\] バーを使用します。[メッセージと結果を表示する (チュートリアル)](output)を参照してください。

## 関連項目

- [Editor\_ViewToDev](../macro/editor_viewtodev)
- [Editor\_ShowTip](../macro/editor_showtip)
- [Editor\_InsertFileW](../macro/editor_insertfilew)
- [1 つのプラグインに複数のコマンドを用意する (チュートリアル)](several_commands)
- [カーソルの位置に一覧を表示する (チュートリアル)](word_list)
