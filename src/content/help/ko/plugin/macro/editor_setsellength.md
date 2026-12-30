# Editor\_SetSelLength

선택 영역의 문자 길이를 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLen`

선택 영역의 길이를 문자 단위로 지정합니다. CR+LF는 두 문자로 셉니다. 새 선택 영역은 현재 선택 영역의 시작 위치에서 시작하며, 아무것도 선택되지 않은 경우에는 커서 위치에서 시작합니다. 이 매개 변수가 0이면 선택이 취소되고 커서가 선택 영역의 시작 위치로 이동합니다. 커서는 새 선택 영역의 시작 위치에 남아 있지만, 빠른 보기 모드에서는 끝 위치로 이동합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 선택 영역의 시작 위치부터 5글자를 선택합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelLength( hwndView, 5 );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
