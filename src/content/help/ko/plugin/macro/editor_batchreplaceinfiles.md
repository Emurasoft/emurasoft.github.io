# Editor\_BatchReplaceInFiles

지정한 위치의 여러 파일에서 여러 문자열을 바꿉니다. 이 인라인 함수를 사용하거나 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

이 인라인 함수는 plugin.h를 포함하기 전에 `EE_STRICT`를 정의한 경우에만 사용할 수 있습니다.

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pBatchArray`

[FIND\_REPLACE\_INFO 구조체](../structure/find_replace_info) 배열에 대한 포인터를 지정합니다.

`pGrepInfo`

[BATCH\_GREP\_INFO 구조체](../structure/batch_grep_info)에 대한 포인터를 지정합니다.

## 반환 값

사용자가 중단하면 FALSE를 반환하고, 그렇지 않으면 TRUE를 반환합니다.

## 예시

다음 예시는 폴더의 `*.txt` 파일에서 두 단어를 바꿉니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = { { L"colour", L"color" }, { L"grey", L"gray" } };
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.pszBackupPath = L"C:\\Projects\\Backup";
	bgi.nCP = CODEPAGE_UTF8;
	if( Editor_BatchReplaceInFiles( hwndView, aInfo, &bgi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", bgi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 20.0 이상에서 지원됩니다.
