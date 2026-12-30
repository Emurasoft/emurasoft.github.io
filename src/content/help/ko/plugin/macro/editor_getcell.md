# Editor\_GetCell

지정한 셀의 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CELL](../message/ee_get_cell) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGetCellInfo`

[GET\_CELL\_INFO](../structure/get_cell_info) 구조체에 대한 포인터입니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

_pGetCellInfo->cch_가 0인지 여부에 관계없이 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. _pGetCellInfo->iColumn_이 -1이면 반환 값은 열의 수이며, 문서가 CSV 모드가 아니면 0입니다. 줄이나 열이 존재하지 않으면 반환 값은 0입니다. 빠른 보기 모드에서는 지금까지 표시된 열만 셉니다. 그 밖의 열은 가져올 수 없습니다. 버퍼가 너무 작으면 텍스트가 잘립니다. 버전 26.5.3 이하에서는 CELL\_INCLUDE\_QUOTES 또는 CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER를 지정하면 이 경우 텍스트가 비어 있습니다.

## 예시

다음 예시는 CSV 문서에서 두 번째 줄, 세 번째 열에 있는 셀의 텍스트를 표시합니다. 줄과 열의 번호는 0부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = 1;
	gci.iColumn = 2;
	gci.cch = Editor_GetCell( hwndView, &gci, NULL );   // 버퍼의 크기
	if( gci.cch == 0 )  return;   // 셀이 없음
	std::vector<WCHAR> buf( gci.cch );
	Editor_GetCell( hwndView, &gci, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 14.7 이상에서 지원됩니다.
