# プロパティのダイアログ ボックスを作成する (チュートリアル)

プラグインには、設定用のダイアログ ボックスを付けることができます。ユーザーは、\[プラグインの設定\] ダイアログ ボックスの \[プロパティ\] ボタンで開きます。 {{win}}

## リソース

次の番号を `resource.h` に追加します。

```cpp
#define IDD_PROP     104
#define IDC_NAME     1001
```

次のダイアログ ボックスを `MyPlugin.rc` に追加します。

```
#include <winresrc.h>

IDD_PROP DIALOGEX 0, 0, 200, 70
STYLE DS_SHELLFONT | DS_MODALFRAME | WS_POPUP | WS_CAPTION | WS_SYSMENU
CAPTION "My Plug-in Properties"
FONT 8, "MS Shell Dlg"
BEGIN
	LTEXT          "&Name:", -1, 10, 12, 40, 8
	EDITTEXT       IDC_NAME, 50, 10, 140, 14, ES_AUTOHSCROLL
	DEFPUSHBUTTON  "OK", IDOK, 84, 46, 50, 14
	PUSHBUTTON     "Cancel", IDCANCEL, 140, 46, 50, 14
END
```

## コード

クラスの `QueryProperties` 関数と `SetProperties` 関数を、次のように置き換えます。

```cpp
	BOOL QueryProperties( HWND hDlg );
	BOOL SetProperties( HWND hDlg );
```

次のコードを `MyPlugin.cpp` に追加します。

```cpp
static INT_PTR CALLBACK PropDlgProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrameFromDlg( hwnd ) );
	if( pFrame == NULL )  return FALSE;

	switch( msg ){
	case WM_INITDIALOG:
	{
		WCHAR szName[100];
		pFrame->GetProfileString( L"Name", szName, _countof( szName ), L"World" );
		SetDlgItemTextW( hwnd, IDC_NAME, szName );
		Editor_Info( pFrame->m_hWnd, EI_WM_INITDIALOG, (LPARAM)hwnd );
		return TRUE;
	}
	case WM_COMMAND:
		if( LOWORD( wParam ) == IDOK ){
			WCHAR szName[100];
			GetDlgItemTextW( hwnd, IDC_NAME, szName, _countof( szName ) );
			pFrame->WriteProfileString( L"Name", szName );
			EndDialog( hwnd, IDOK );
			return TRUE;
		}
		if( LOWORD( wParam ) == IDCANCEL ){
			EndDialog( hwnd, IDCANCEL );
			return TRUE;
		}
		break;
	case WM_CTLCOLORDLG:
	case WM_CTLCOLORSTATIC:
	case WM_CTLCOLOREDIT:
	case WM_CTLCOLORBTN:
	case WM_CTLCOLORLISTBOX:
		return Editor_Info( pFrame->m_hWnd, EI_WM_CTLCOLOR, (LPARAM)wParam );
	case WM_THEMECHANGED:
		Editor_Info( pFrame->m_hWnd, EI_WM_THEMECHANGED, (LPARAM)hwnd );
		break;
	}
	return FALSE;
}

BOOL CMyFrame::QueryProperties( HWND hDlg )
{
	return TRUE;   // ダイアログ ボックスがあるため、[プロパティ] ボタンを使用できる
}

BOOL CMyFrame::SetProperties( HWND hDlg )
{
	return DialogBox( EEGetLocaleInstanceHandle(), MAKEINTRESOURCE( IDD_PROP ), hDlg, PropDlgProc ) == IDOK;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szName[100];
	GetProfileString( L"Name", szName, _countof( szName ), L"World" );
	Editor_InsertW( hwndView, szName );
	SetProperties( hwndView );
}
```

`QueryProperties` が TRUE を返すため、EmEditor は \[プロパティ\] ボタンを有効にします。ユーザーがクリックすると、EmEditor が `SetProperties` を呼び出します。

## ダーク モード

ユーザーが非常に暗いテーマを選択していると、ダイアログ ボックスも暗い色になります。`EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR`、`EI_WM_THEMECHANGED` の呼び出しにより、作成したダイアログ ボックスも同じ色になります。明るいテーマでは、何も実行されません。

## 関連項目

- [設定を保存する (チュートリアル)](settings)
- [複数の言語に対応する (チュートリアル)](localized)
- [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)
- [ユーザーに確認や選択を求める (チュートリアル)](ask_user)
