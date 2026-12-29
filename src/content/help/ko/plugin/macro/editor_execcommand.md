# Editor\_ExecCommand

지정한 명령을 실행합니다. 이 인라인 함수를 사용하거나 [EE\_EXEC\_COMMAND](../message/ee_exec_command) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmdID`

실행할 명령의 식별자입니다. [명령 ID](../cmdid/index)를 참조하십시오.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 현재 줄을 복제하고 복사본을 대문자로 변경합니다. ID의 목록은 [명령 ID](../cmdid/index)를 참조하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );
	Editor_ExecCommand( hwndView, EEID_DOWN );
	Editor_ExecCommand( hwndView, EEID_SELECT_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
