# 플러그 인 하나에 여러 명령 넣기 (튜토리얼)

EmEditor는 플러그 인마다 메뉴 항목 하나와 도구 모음 버튼 하나를 표시하며, 사용자는 이 항목에만 바로 가기 키를 할당할 수 있습니다. 이 페이지에서는 이러한 제한이 있어도 플러그 인 하나로 여러 명령을 제공하는 방법을 보여 줍니다. {{win}}

## 어떤 방법이 알맞은가

| 원하는 것 | 방법 |
| --- | --- |
| 사용자가 목록에서 명령을 선택 | 아래 예시와 같은 메뉴 |
| 명령마다 버튼 하나 | [사용자 지정 도구 모음](toolbar) 또는 [사용자 지정 모음](custom_bar) |
| 명령마다 바로 가기 키 하나 | 아래 예시와 같이 명령마다 짧은 매크로 하나 |
| 거의 같은 일을 하는 두 명령 | 키를 검사합니다. `GetKeyState( VK_SHIFT ) < 0`이면 사용자가 Shift 키를 누르고 있습니다. |
| 서로 관계가 없는 명령 | 명령마다 플러그 인 하나 |

## 예시

이 플러그 인에는 세 가지 명령이 있습니다. 사용자가 플러그 인을 실행하면 메뉴가 나타납니다. 매크로는 메뉴 없이 각 명령을 실행할 수 있습니다.

클래스에 다음 줄을 추가합니다. 첫 번째 줄은 0을 반환하는 `UserMessage` 함수를 대체합니다.

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
bool RunCommand( HWND hwndView, int nCommand );
```

```cpp
enum {
	CMD_UPPER = 1,
	CMD_LOWER,
	CMD_DATE,
};

// 어떤 방법으로 명령을 실행해도 이 함수가 호출됩니다.
bool CMyFrame::RunCommand( HWND hwndView, int nCommand )
{
	switch( nCommand ){
	case CMD_UPPER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_UPPER ) != FALSE;
	case CMD_LOWER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_LOWER ) != FALSE;
	case CMD_DATE:
	{
		WCHAR sz[80];
		if( GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL ) == 0 )  return false;
		Editor_InsertW( hwndView, sz );
		return true;
	}
	}
	return false;   // 알 수 없는 명령
}

// 사용자가 플러그 인을 실행하면 메뉴에서 실행할 명령을 묻습니다.
void CMyFrame::OnCommand( HWND hwndView )
{
	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, CMD_UPPER, L"&Uppercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_LOWER, L"&Lowercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_DATE, L"Insert &Date" );
	POINT pt;
	GetCursorPos( &pt );
	const int nCommand = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCommand != 0 )  RunCommand( hwndView, nCommand );
}

// 매크로는 명령의 번호를 보냅니다.
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	return RunCommand( hwndView, (int)wParam );
}
```

메뉴는 마우스 포인터의 위치에 나타납니다. 사용자가 주로 키로 플러그 인을 실행한다면 커서 위치에 표시하는 것이 더 좋습니다. [사용자에게 묻기 (튜토리얼)](ask_user)을 참조하십시오.

## 명령마다 바로 가기 키를 할당하려면

1. 명령마다 한 줄짜리 매크로를 작성합니다. 마지막 숫자는 명령의 번호입니다. 여기서 1은 대문자로 변환하는 명령입니다.

```javascript
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1 );
```

2. 매크로를 `Uppercase.jsee`와 같은 이름으로 저장하고 **내 매크로**에 추가합니다. [매크로 파일을 실행하려면](../../howto/macro/macro_run)을 참조하십시오.
3. 구성 속성의 [**키보드** 페이지](../../dlg/properties/keyboard/index)에서 매크로에 키를 할당합니다.

**내 매크로**에 있는 매크로는 매크로 도구 모음에도 버튼으로 표시됩니다.

플러그 인을 공유하는 경우에는 패키지에 매크로도 넣으십시오. 사용자의 매크로에 명령의 번호가 들어 있으므로 새 버전에서 번호를 변경하지 마십시오.

## 참조

- [매크로 및 플러그 인과 데이터 교환 (튜토리얼)](messages)
- [명령과 매크로 실행 (튜토리얼)](commands)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [ExecutePlugin 메서드](../../macro/editor/editor_executeplugin)
