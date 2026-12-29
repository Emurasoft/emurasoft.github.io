# Editor\_SetColumn

텍스트의 열을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_COLUMN](../message/ee_set_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 0 또는 양수이고, 실패하면 음수입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 CSV 문서의 첫 번째 열 앞에 줄 번호 열을 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::wstring str;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( y > 0 )  str += L"\n";
		str += ( y == 0 ) ? std::wstring( L"No" ) : std::to_wstring( y );
	}
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;
	cs.yLineTop = 0;
	cs.yLines = nLines;
	cs.pBuf = &str[0];
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 마지막 줄이 비어 있을 수 있음
	Editor_SetColumn( hwndView, &cs );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 16.7 이상에서 지원됩니다.
