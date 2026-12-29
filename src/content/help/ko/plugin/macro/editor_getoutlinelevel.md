# Editor\_GetOutlineLevel

지정한 논리 줄의 개요 수준을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogicalLine`

0부터 시작하는 논리 줄을 지정합니다.

## 반환 값

반환 값은 지정한 논리 줄의 개요 수준입니다. 오류가 발생하면 반환 값은 -1입니다. 문서가 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열려 있는 경우에도 오류가 발생합니다.

## 예시

다음 예시는 현재 줄의 개요 수준을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Level: %d", Editor_GetOutlineLevel( hwndView, pt.y ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
