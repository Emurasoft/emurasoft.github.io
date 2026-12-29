# Editor\_BatchFindInFiles

지정한 위치의 여러 파일에서 여러 문자열을 검색합니다. 검색된 파일 목록은 현재 창에 표시됩니다. 현재 문서가 수정된 경우 현재 파일의 변경 내용을 저장할지 묻는 메시지가 표시됩니다. 이 인라인 함수를 사용하거나 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 메시지를 명시적으로 보낼 수 있습니다.

FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OPEN\_FILTER를 지정하면 현재 문서는 변경되지 않습니다.

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

이 인라인 함수는 C++에서만 사용할 수 있습니다.

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pBatchArray`

[FIND\_REPLACE\_INFO 구조체](../structure/find_replace_info) 배열에 대한 포인터를 지정합니다.

`pBatchGrepInfo`

[BATCH\_GREP\_INFO 구조체](../structure/batch_grep_info)에 대한 포인터를 지정합니다.

## 반환 값

성공하면 TRUE를 반환하고, 사용자가 중단하거나 오류가 발생하면 FALSE를 반환합니다.

## 예시

다음 예시는 폴더의 `*.txt` 파일에서 두 문자열을 한 번에 찾습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aFind[] = { L"TODO", L"FIXME" };
	FIND_REPLACE_INFO aInfo[_countof( aFind )] = { 0 };
	for( int i = 0; i < _countof( aFind ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE;
		aInfo[i].pszFind = aFind[i];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.nCP = CODEPAGE_UTF8;
	Editor_BatchFindInFiles( hwndView, aInfo, &bgi );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 20.0 이상에서 지원됩니다.
