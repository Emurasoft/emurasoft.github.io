# EP\_SET\_UNINSTALL

플러그 인을 제거합니다.

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들입니다.

`pszUninstallCommand`

반환 값이 UNINSTALL\_RUN\_COMMAND일 때 실행할 명령을 받는 MAX\_PATH 문자 크기의 버퍼에 대한 포인터입니다.

`pszUninstallParam`

반환 값이 UNINSTALL\_RUN\_COMMAND일 때 실행할 명령의 매개 변수를 받는 MAX\_PATH 문자 크기의 버퍼에 대한 포인터입니다.

## 반환 값

반환 값은 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| UNINSTALL\_FALSE | 제거하지 않습니다. |
| UNINSTALL\_SIMPLE\_DELETE | 플러그 인 DLL 파일을 단순히 삭제합니다. |
| UNINSTALL\_RUN\_COMMAND | 지정한 명령을 실행합니다. |

TRUE (1)는 UNINSTALL\_SIMPLE\_DELETE와 같은 의미이고, FALSE (0)는 UNINSTALL\_FALSE와 같은 의미입니다.

## 참고

반환 값이 UNINSTALL\_FALSE가 아니면 EmEditor는 [EVENT\_CLOSE](../event/index) 이벤트를 보내고 플러그 인을 언로드한 다음 DLL 파일을 삭제하거나 명령을 실행합니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `SetUninstall` 함수가 호출됩니다.

## 예시

다음 예시는 사용자에게 확인한 후 플러그 인의 설정을 삭제하고, DLL 파일은 EmEditor가 삭제하도록 합니다.

```cpp
BOOL CMyFrame::QueryUninstall( HWND hDlg )
{
	return TRUE;
}

BOOL CMyFrame::SetUninstall( HWND hDlg, LPWSTR pszUninstallCommand, LPWSTR pszUninstallParam )
{
	if( MessageBoxW( hDlg, L"Uninstall My Plug-in?", L"My Plug-in", MB_YESNO ) != IDYES )  return UNINSTALL_FALSE;
	EraseProfile();   // 설정을 삭제
	return UNINSTALL_SIMPLE_DELETE;   // EmEditor가 DLL을 삭제
}
```

## 버전

버전 3.00 이상에서 지원됩니다. 단, 반환 값 UNINSTALL\_RUN\_COMMAND와 pszUninstallCommand 매개 변수 및 pszUninstallParam 매개 변수는 버전 6.00 이상에서 지원됩니다.
