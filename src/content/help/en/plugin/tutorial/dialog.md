# Dialog Box for the Properties (Tutorial)

A plug-in can have a dialog box for its settings. The user opens it with the **Properties** button of the **Customize Plug-ins** dialog box. {{win}}

## Resources

Add the numbers to `resource.h`:

```cpp
#define IDD_PROP     104
#define IDC_NAME     1001
```

Add the dialog box to `MyPlugin.rc`:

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

## Code

In the class, replace the functions `QueryProperties` and `SetProperties`:

```cpp
	BOOL QueryProperties( HWND hDlg );
	BOOL SetProperties( HWND hDlg );
```

Add this code to `MyPlugin.cpp`:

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
	return TRUE;   // there is a dialog box, so the Properties button is available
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

`QueryProperties` returns TRUE, so EmEditor enables the **Properties** button. When the user clicks it, EmEditor calls `SetProperties`.

## Dark Mode

If the user selected a very dark theme, dialog boxes are also dark. The calls with `EI_WM_INITDIALOG`, `EI_WM_CTLCOLOR`, and `EI_WM_THEMECHANGED` give your dialog box the same colors. In a light theme, they do nothing.

## See Also

- [Saving Settings (Tutorial)](settings)
- [Texts in Several Languages (Tutorial)](localized)
- [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)
- [Asking the User (Tutorial)](ask_user)
