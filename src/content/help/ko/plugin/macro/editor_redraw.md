# Editor\_Redraw

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. 이 인라인 함수를 사용하거나 [EE\_REDRAW](../message/ee_redraw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bRedraw`

다시 그리기 상태를 지정합니다. 이 매개 변수가 TRUE이면 변경 후 내용을 다시 그릴 수 있습니다. FALSE이면 변경 후 내용을 다시 그릴 수 없습니다. 다시 그리기가 중지되어 있지 않으면 TRUE는 아무 일도 하지 않습니다. 호출 횟수는 세지 않습니다. TRUE로 한 번 호출하면 그 전에 FALSE로 호출한 것이 모두 종료됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 1,000줄을 삽입합니다. 모든 줄을 삽입할 때까지 창을 다시 그리지 않으므로 더 빠릅니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );
	for( int i = 1; i <= 1000; i++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"Line %d\r\n", i );
		Editor_InsertW( hwndView, sz );
	}
	Editor_Redraw( hwndView, TRUE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
