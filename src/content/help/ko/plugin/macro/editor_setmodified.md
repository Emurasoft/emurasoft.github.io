# Editor\_SetModified

텍스트의 수정 상태를 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_MODIFIED](../message/ee_set_modified) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bModified`

수정됨 상태로 변경하려면 TRUE를, 수정되지 않음 상태로 변경하려면 FALSE를 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 수정 상태를 변경하지 않고 문서의 시작 부분에 한 줄을 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_InsertW( hwndView, L"-- For review only --\r\n" );
	Editor_SetModified( hwndView, bModified );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
