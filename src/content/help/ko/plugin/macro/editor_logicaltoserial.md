# Editor\_LogicalToSerial

논리 좌표를 일련 위치로 변환합니다. 일련 위치는 전체 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 개행도 셉니다. CR+LF는 두 문자로, CR만 또는 LF만은 한 문자로 셉니다. 이 인라인 함수를 사용하거나 [EE\_LOGICAL\_TO\_SERIAL](../message/ee_logical_to_serial) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptLogical`

변환할 논리 좌표를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 문서에 존재해야 합니다. 줄의 끝이나 문서의 끝을 넘는 위치를 지정하면 잘못된 값이 반환됩니다.

## 반환 값

일련 위치를 반환합니다.

## 예시

다음 예시는 커서의 위치를 문서의 시작 부분부터의 문자 수로 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are before the cursor.", Editor_LogicalToSerial( hwndView, &pt ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
