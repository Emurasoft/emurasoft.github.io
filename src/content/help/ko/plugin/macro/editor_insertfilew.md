# Editor\_InsertFileW

지정한 파일의 내용을 커서 위치에 삽입합니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_INSERT\_FILEW 메시지](../message/ee_insert_filew)를 명시적으로 보낼 수 있습니다.

텍스트가 선택되어 있으면 선택 영역이 파일의 내용으로 바뀝니다.

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`plfi`

[LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 구조체에 대한 포인터입니다. 이 매개 변수가 NULL이면 Editor\_InsertFileW는 현재 구성의 인코딩으로 파일을 삽입합니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 존재하지 않는 파일을 지정하면 Editor\_InsertFileW는 실패합니다.

## 반환 값

파일이 존재하지 않으면 반환 값은 0입니다. 그렇지 않으면 EmEditor가 파일을 읽지 못한 경우에도 반환 값은 보통 0이 아닌 값입니다.

## 예시

다음 예시는 파일의 텍스트를 문서의 커서 위치에 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	ExpandEnvironmentStringsW( L"%APPDATA%\\signature.txt", szPath, _countof( szPath ) );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	if( !Editor_InsertFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be inserted.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
