# Editor\_GetMultiSel

선택 영역이 여러 개 있을 때 지정한 선택 영역의 정보를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iSel`

정보를 가져올 선택 영역의 0부터 시작하는 인덱스입니다. 선택 영역의 순서는 문서의 위쪽부터입니다. -1을 지정하면 선택 영역의 개수가 반환됩니다. 다중 선택이 없으면 텍스트가 선택되어 있어도 개수는 0입니다. 이 경우에는 [Editor\_GetSelStart](editor_getselstart)와 [Editor\_GetSelEnd](editor_getselend)를 사용하십시오.

`pSelInfo`

[SEL\_INFO](../structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

`iSel`이 -1이면 반환 값은 선택 영역의 개수입니다. 그렇지 않으면 지정한 선택 영역의 정보를 가져온 경우 TRUE입니다. 선택 영역이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다.

## 예시

다음 예시는 선택 영역의 수와 첫 번째 선택 영역이 시작되는 줄을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	if( nCount == 0 )  return;   // 다중 선택이 아님
	SEL_INFO si = { 0 };
	si.cbSize = sizeof( si );
	Editor_GetMultiSel( hwndView, 0, &si );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu selections. The first one begins on line %Id.", nCount, si.ptStart.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 13.00 이상에서 지원됩니다.
