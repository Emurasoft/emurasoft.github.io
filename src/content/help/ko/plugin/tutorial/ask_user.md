# 사용자에게 묻기 (튜토리얼)

플러그 인이 사용자의 답을 받기 위해 항상 자체 대화 상자를 만들어야 하는 것은 아닙니다. {{win}}

## 예 또는 아니요

다음 예시는 사용자에게 확인한 후 빈 줄을 모두 삭제합니다. 텍스트가 선택되어 있으면 이 명령은 선택 영역의 빈 줄만 삭제합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nResult = MessageBoxW( m_hWnd, L"Delete all empty lines?", L"My Plug-in", MB_YESNOCANCEL | MB_ICONQUESTION );
	if( nResult == IDYES ){
		Editor_ExecCommand( hwndView, EEID_REMOVE_EMPTY_LINES );
	}
}
```

메시지 상자의 소유자로 `m_hWnd`를 사용하십시오. 그러면 메시지 상자가 EmEditor의 창 앞에 계속 표시되고, 메시지 상자를 닫을 때까지 사용자가 텍스트를 변경할 수 없습니다.

## 커서 위치의 메뉴

메뉴는 키 하나로 항목을 선택할 수 있어 빠르게 사용할 수 있습니다.

다음 예시는 날짜, 시간 또는 사용자 이름을 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 화면에서 커서의 위치
	POINT_PTR pt, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	pt.y++;   // 줄의 아래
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
		return;   // 0이면 사용자가 메뉴를 닫았음
	}
	Editor_InsertW( hwndView, sz );
}
```

## 파일을 선택하려면

다음 예시는 사용자가 선택한 파일의 텍스트를 삽입합니다.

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
	if( !GetOpenFileNameW( &ofn ) )  return;   // 사용자가 대화 상자를 취소했음

	Editor_InsertFileW( hwndView, NULL, szPath );
}
```

`OFN_NOCHANGEDIR`은 중요합니다. 이 플래그가 없으면 대화 상자가 EmEditor의 현재 폴더를 변경합니다.

## 다른 방법

- 텍스트나 여러 값을 입력받으려면 대화 상자를 만드십시오. [속성 대화 상자 (튜토리얼)](dialog)을 참조하십시오.
- 사용자가 긴 텍스트를 편집할 수 있게 하려면 탭을 여십시오. [임시 문서에 텍스트 표시 (튜토리얼)](temporary)을 참조하십시오.
- 묻지 않고 정보만 표시하려면 상태 표시줄이나 **출력 모음**을 사용하십시오. [메시지와 결과 표시 (튜토리얼)](output)을 참조하십시오.

## 참조

- [Editor\_ViewToDev](../macro/editor_viewtodev)
- [Editor\_ShowTip](../macro/editor_showtip)
- [Editor\_InsertFileW](../macro/editor_insertfilew)
- [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](several_commands)
- [커서 위치에 목록 표시 (튜토리얼)](word_list)
