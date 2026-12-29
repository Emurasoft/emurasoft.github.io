# 属性对话框 (教程)

插件可以有一个用于其设置的对话框。用户通过 **自定义插件** 对话框的 **属性** 按钮打开它。 {{win}}

## 资源

将以下编号添加到 `resource.h`：

```cpp
#define IDD_PROP     104
#define IDC_NAME     1001
```

将对话框添加到 `MyPlugin.rc`：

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

## 代码

在类中，替换函数 `QueryProperties` 和 `SetProperties`：

```cpp
	BOOL QueryProperties( HWND hDlg );
	BOOL SetProperties( HWND hDlg );
```

将以下代码添加到 `MyPlugin.cpp`：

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
	return TRUE;   // 有对话框，因此“属性”按钮可用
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

由于 `QueryProperties` 返回 TRUE，EmEditor 会启用 **属性** 按钮。用户点击该按钮时，EmEditor 会调用 `SetProperties`。

## 深色模式

如果用户选择了极深色主题，对话框也会变暗。使用 `EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR` 和 `EI_WM_THEMECHANGED` 的调用会使你的对话框采用相同的颜色。在浅色主题中，它们不起任何作用。

## 另请参阅

- [保存设置 (教程)](settings)
- [多种语言的文本 (教程)](localized)
- [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)
- [询问用户 (教程)](ask_user)
