# Editor\_LoadFileW

지정한 파일을 EmEditor로 불러옵니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_LOAD\_FILEW](../message/ee_load_filew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* plfi, LPCWSTR szFileName
);
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`plfi`

[LOAD\_FILE\_INFO\_EX 또는 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 구조체에 대한 포인터입니다. 초기 커서 위치를 지정하려면 LOAD\_FILE\_INFO\_EX\_V2를 사용합니다. 이 매개 변수가 NULL이면 Editor\_LoadFileW는 구성의 설정을 사용하며, 파일이 활성 문서를 대체합니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 파일이 존재하지 않으면 EmEditor가 이 이름으로 빈 파일을 만듭니다. `plfi`가 NULL이 아니면 EmEditor가 먼저 사용자에게 묻고, 사용자가 취소하면 Editor\_LoadFileW는 실패합니다. 이를 원하지 않으면 먼저 파일이 존재하는지 확인하십시오.

## 반환 값

파일을 성공적으로 열면 반환 값은 0이 아닌 값입니다. 파일을 열 수 없으면 반환 값은 0입니다.

`plfi`가 NULL이고 파일이 이미 열려 있으면 EmEditor가 해당 문서를 활성화하지만 반환 값은 0입니다.

## 예시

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

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
