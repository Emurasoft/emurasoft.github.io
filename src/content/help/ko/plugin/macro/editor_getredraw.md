# Editor\_GetRedraw

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 하는 플래그를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_REDRAW](../message/ee_get_redraw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

변경 내용이 다시 그려지면 반환 값은 TRUE입니다. 변경 내용이 다시 그려지지 않으면 반환 값은 FALSE입니다.

## 예시

다음 예시는 다시 그리기가 아직 중지되지 않은 경우에만 중지하고, 마지막에 이전 상태로 되돌립니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bRedraw = Editor_GetRedraw( hwndView );
	if( bRedraw )  Editor_Redraw( hwndView, FALSE );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
	if( bRedraw )  Editor_Redraw( hwndView, TRUE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
