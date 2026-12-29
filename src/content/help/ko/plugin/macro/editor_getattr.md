# Editor\_GetAttr

지정한 위치의 구성과 특성을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ATTR](../message/ee_get_attr) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pAI`

[ATTR\_INFO](../structure/attr_info) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 예시

다음 예시는 커서가 주석 안에 있는지 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	ATTR_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ai.ptLogical );
	ai.nFlags = AI_NEED_ALL;
	if( Editor_GetAttr( hwndView, &ai ) ){
		MessageBoxW( hwndView, ( ai.nAttr & ATTR_COMMENT ) ? L"This is a comment." : L"This is not a comment.", L"My Plug-in", MB_OK );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
