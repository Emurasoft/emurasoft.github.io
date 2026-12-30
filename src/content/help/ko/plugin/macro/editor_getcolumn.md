# Editor\_GetColumn

CSV 모드에서 텍스트의 열을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_COLUMN](../message/ee_get_column) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 종료 NULL을 포함하여 텍스트를 가져오는 데 필요한 버퍼의 크기(문자 단위)이고, 실패하면 음수입니다. 반환 값은 텍스트를 가져오는 데 필요한 정확한 크기보다 클 수 있습니다. 빠른 보기 모드에서는 지금까지 표시된 열만 가져올 수 있으며, 텍스트가 67,108,864자보다 길어도 실패합니다. 버전 26.5.3 이하에서는 그 밖의 열에 대해 오류 대신 빈 문자열이 반환됩니다.

## 예시

다음 예시는 CSV 문서의 첫 번째 열에 있는 셀을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;   // 첫 번째 열
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_INCLUDE_NONE | USE_HGLOBAL;
	if( FAILED( Editor_GetColumn( hwndView, &cs ) ) || cs.hGlobalData == NULL )  return;

	LPCWSTR pszText = (LPCWSTR)GlobalLock( cs.hGlobalData );
	if( pszText != NULL ){
		MessageBoxW( hwndView, pszText, L"My Plug-in", MB_OK );
		GlobalUnlock( cs.hGlobalData );
	}
	GlobalFree( cs.hGlobalData );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 16.8 이상에서 지원됩니다.
