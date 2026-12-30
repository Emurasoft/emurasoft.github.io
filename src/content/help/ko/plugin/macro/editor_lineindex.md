# Editor\_LineIndex

EmEditor에서 지정한 줄의 첫 문자의 문자 인덱스를 가져옵니다. 문자 인덱스는 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 이 인라인 함수를 사용하거나 [EE\_LINE\_INDEX](../message/ee_line_index) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bLogical`

줄 번호가 논리 좌표이면 TRUE를 지정합니다. 줄 번호가 표시 좌표이면 FALSE를 지정합니다.

`yLine`

0부터 시작하는 줄 번호를 지정합니다. -1은 현재 줄 번호(커서가 있는 줄)를 지정합니다. -1을 지정하면 `bLogical`과 관계없이 커서가 있는 논리 줄이 사용됩니다.

## 반환 값

반환 값은 `yLine` 매개 변수에 지정한 줄의 문자 인덱스입니다. 버전 26.5.3 이하에서는 빠른 보기 모드에서 표시 좌표를 사용해도 필터로 숨겨진 줄이 포함됩니다.

## 예시

다음 예시는 커서의 위치를 문서의 시작 부분부터의 문자 수로 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const UINT_PTR nLineStart = Editor_LineIndex( hwndView, TRUE, pt.y );

	WCHAR sz[80];
	swprintf_s( sz, L"The line begins at %Iu, and the cursor is at %Iu.", nLineStart, nLineStart + pt.x );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
