# 속성 대화 상자 (튜토리얼)

플러그 인에는 설정용 대화 상자가 있을 수 있습니다. 사용자는 **플러그 인 사용자 지정** 대화 상자의 **속성** 버튼으로 이 대화 상자를 엽니다. {{win}}

## 리소스

`resource.h`에 다음 번호를 추가합니다.

```cpp
#define IDD_PROP     104
#define IDC_NAME     1001
```

`MyPlugin.rc`에 다음 대화 상자를 추가합니다.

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

## 코드

클래스에서 `QueryProperties`와 `SetProperties` 함수를 다음과 같이 바꿉니다.

```cpp
	BOOL QueryProperties( HWND hDlg );
	BOOL SetProperties( HWND hDlg );
```

`MyPlugin.cpp`에 다음 코드를 추가합니다.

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
	return TRUE;   // 대화 상자가 있으므로 속성 버튼을 사용할 수 있음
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

`QueryProperties`가 TRUE를 반환하므로 EmEditor에서 **속성** 버튼을 사용할 수 있습니다. 사용자가 이 버튼을 클릭하면 EmEditor가 `SetProperties`를 호출합니다.

## 어두운 모드

사용자가 아주 어두운 테마를 선택하면 대화 상자도 어두워집니다. `EI_WM_INITDIALOG`, `EI_WM_CTLCOLOR`, `EI_WM_THEMECHANGED`를 사용하는 호출은 플러그 인의 대화 상자에 같은 색을 적용합니다. 밝은 테마에서는 아무 일도 하지 않습니다.

## 참조

- [설정 저장 (튜토리얼)](settings)
- [여러 언어로 텍스트 표시 (튜토리얼)](localized)
- [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)
- [사용자에게 묻기 (튜토리얼)](ask_user)
