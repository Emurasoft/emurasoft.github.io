# Editor\_SetCell

지정한 셀의 텍스트를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CELL](../message/ee_set_cell) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pCellInfo`

[GET\_CELL\_INFO](../structure/get_cell_info) 구조체에 대한 포인터입니다.

`szString`

설정할 문자열을 지정합니다.

## 반환 값

성공하면 반환 값은 0 또는 양수이고, 실패하면 음수입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 두 번째 줄의 첫 번째 셀에 현재 날짜를 씁니다. 필요하면 EmEditor가 따옴표를 추가합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, 0, NULL, L"yyyy-MM-dd", szDate, _countof( szDate ), NULL );
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_AUTO_QUOTE;
	gci.yLine = 1;
	gci.iColumn = 0;
	Editor_SetCell( hwndView, &gci, szDate );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 16.7 이상에서 지원됩니다.
