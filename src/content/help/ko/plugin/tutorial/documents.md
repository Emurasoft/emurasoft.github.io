# 문서와 파일 다루기 (튜토리얼)

EmEditor의 창 하나에는 탭마다 하나씩 여러 문서가 있을 수 있습니다. `hwndView`를 사용하는 함수는 활성 문서에 적용됩니다. 이름에 "Doc"이 있는 함수는 모든 문서에 사용할 수 있습니다. {{win}}

## 창의 모든 문서

다음 예시는 열려 있는 모든 문서의 경로를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

문서를 지정하는 방법은 인덱스와 핸들(`HEEDOC`) 두 가지입니다. 인덱스는 사용자가 탭을 이동하거나 닫으면 바뀝니다. 핸들은 문서를 닫을 때까지 바뀌지 않으므로, 나중에 그 문서가 필요하면 핸들을 저장해 두십시오.

## 문서에 대한 정보

다음 예시는 문서의 경로, 인코딩 및 개행 종류를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const int nCP = (int)Editor_Info( hwndView, EI_GET_ENCODE, 0 );
	const int nNewline = (int)Editor_Info( hwndView, EI_GET_NEWLINE_CODE, 0 );

	LPCWSTR pszNewline = L"mixed";
	if( nNewline == FLAG_CR_AND_LF )  pszNewline = L"CR+LF";
	if( nNewline == FLAG_CR_ONLY )  pszNewline = L"CR";
	if( nNewline == FLAG_LF_ONLY )  pszNewline = L"LF";

	WCHAR sz[MAX_PATH + 100];
	swprintf_s( sz, L"Path: %s\nEncoding: %d\nNewline: %s", szPath, nCP, pszNewline );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`Editor_Info`와 `Editor_DocInfoEx`에는 다른 명령도 많이 있습니다. 예를 들어 문서의 인코딩을 읽고 설정할 수 있으며, 개행 방법과 읽기 전용 상태를 읽을 수 있습니다. 모든 명령은 [EE\_INFO](../message/ee_info)를 참조하십시오.

## 파일을 열고 저장하려면

다음 예시는 Windows의 `hosts` 파일을 UTF-8로 열고 인코딩을 감지합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 필요하면 새 탭이나 새 창에서 파일을 엶
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

다음 예시는 문서의 복사본을 `Temp` 폴더에 저장합니다. 문서의 이름은 바뀌지 않습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW()는 끝에 백슬래시를 추가함
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

## 참조

- [Editor\_DocInfoEx](../macro/editor_docinfoex)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [이벤트 처리 (튜토리얼)](events)
- [인코딩과 개행 (튜토리얼)](encoding)
