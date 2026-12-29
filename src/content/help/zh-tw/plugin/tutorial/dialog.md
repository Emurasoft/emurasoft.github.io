# 屬性的對話方塊 (教學)

外掛程式可以有用於設定的對話方塊。使用者可以使用 **自訂外掛程式** 對話方塊的 **屬性** 按鈕開啟它。 {{win}}

## 資源

請將下列編號加入 `resource.h`：

```cpp
#define IDD_PROP     104
#define IDC_NAME     1001
```

請將對話方塊加入 `MyPlugin.rc`：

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

## 程式碼

在類別中，取代 `QueryProperties` 和 `SetProperties` 函式：

```cpp
	BOOL QueryProperties( HWND hDlg );
	BOOL SetProperties( HWND hDlg );
```

將下列程式碼加入 `MyPlugin.cpp`：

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
	return TRUE;   // 有對話方塊，因此可以使用「屬性」按鈕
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

`QueryProperties` 會傳回 TRUE，因此 EmEditor 會啟用 **屬性** 按鈕。使用者按一下該按鈕時，EmEditor 會呼叫 `SetProperties`。

## 深色模式

如果使用者選擇了非常暗的主題，對話方塊也會變暗。使用 `EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR` 和 `EI_WM_THEMECHANGED` 的呼叫會讓您的對話方塊使用相同的顏色。在淺色主題中，這些呼叫不會執行任何動作。

## 另請參閱

- [儲存設定 (教學)](settings)
- [多種語言的文字 (教學)](localized)
- [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)
- [詢問使用者 (教學)](ask_user)
