# Editor\_IsCharHalfOrFull

(1) UTF-16 문자 값 또는 (2) 스칼라 값으로 표현된 지정한 문자가 반각 문자인지 전각 문자인지 확인합니다. (3) 지정한 문자열의 너비 합계를 셀 수도 있습니다. 이 인라인 함수를 사용하거나 [EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`ch`

(1) 조회할 유니코드 문자를 UTF-16 문자 값으로 표현한 것입니다.

`nScalar`

(2) 조회할 유니코드 문자를 스칼라 값으로 표현한 것입니다.

`pStr`

(3) 조회할 UTF-16 문자열입니다. 탭은 1로 셉니다.

`cchStr`

(3) 조회할 문자열의 길이(UTF-16 문자 단위)입니다.

## 반환 값

(1) `ch`가 반각 문자이면 1을 반환하고, `ch`가 전각 문자 또는 상위나 하위 서로게이트 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(2) `nScalar`가 반각 문자이면 1을 반환하고, `nScalar`가 전각 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(3) 지정한 문자열과 길이의 너비 합계를 반환합니다.

## 예시

다음 예시는 커서 위치에 있는 문자의 너비를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	if( (UINT_PTR)pt.x + 1 >= gli.cch )  return;   // 줄의 끝 또는 그 뒤(가상 공간)

	WCHAR sz[80];
	swprintf_s( sz, L"The width is %d.", Editor_IsCharHalfOrFull( hwndView, buf[pt.x] ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
