# Editor\_SetMultiSel

선택 영역이 여러 개 있을 때 지정한 선택 영역의 정보를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iSel`

정보를 설정할 선택 영역의 0부터 시작하는 인덱스입니다. 선택 영역의 순서는 문서의 위쪽부터입니다.

`pSelInfo`

[SEL\_INFO](../structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

지정한 선택 영역 정보를 설정하면 TRUE입니다. 선택 영역이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다. 빠른 보기 모드에서도 반환 값은 FALSE입니다. 새 선택 영역이 다른 선택 영역과 겹치면 두 선택 영역이 합쳐져 선택 영역의 개수가 줄어듭니다. 선택 영역을 다른 선택 영역 너머로 이동하면 인덱스가 바뀝니다.

## 예시

다음 예시는 여러 선택 영역을 각각 한 글자씩 줄입니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	for( UINT_PTR i = 0; i < nCount; i++ ){
		SEL_INFO si = { 0 };
		si.cbSize = sizeof( si );
		if( Editor_GetMultiSel( hwndView, i, &si ) && si.ptEnd.x > si.ptStart.x ){
			si.ptEnd.x--;
			si.ptCaret = si.ptEnd;
			Editor_SetMultiSel( hwndView, i, &si );
		}
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 20.2 이상에서 지원됩니다.
