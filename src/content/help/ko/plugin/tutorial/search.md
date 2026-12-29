# 찾기 및 바꾸기 (튜토리얼)

플러그 인에서 EmEditor의 검색 기능을 사용할 수 있습니다. 매우 큰 파일에서도 빠르며 정규식을 지원합니다. {{win}}

## 문서 전체에서 바꾸려면

다음 예시는 정규식으로 모든 줄 끝의 공백과 탭을 제거하고, 바꾼 개수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT64 nCount = 0;
	const HRESULT hr = Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"[ \\t]+$", L"", &nCount, NULL );
	if( FAILED( hr ) )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"%llu lines were changed.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

플래그는 **바꾸기** 대화 상자의 옵션에 해당합니다. 중요한 플래그는 다음과 같습니다.

| 플래그 | 의미 |
| --- | --- |
| `FLAG_FIND_CASE` | 대/소문자를 구분합니다. |
| `FLAG_FIND_ONLY_WORD` | 전체 단어만 찾습니다. |
| `FLAG_FIND_REG_EXP` | 정규식을 사용합니다. |
| `FLAG_FIND_ESCAPE` | `\n`, `\t`와 같은 이스케이프 시퀀스를 사용합니다. |
| `FLAG_REPLACE_SEL_ONLY` | 선택한 텍스트에서만 바꿉니다. |
| `FLAG_REPLACE_ALL` | 일치하는 문자열을 모두 바꿉니다. |
| `FLAG_FIND_NO_PROMPT` | 찾지 못해도 메시지를 표시하지 않습니다. |

C++ 문자열에서는 백슬래시를 두 번 써야 합니다. 정규식 `\d+`는 `L"\\d+"`로 씁니다.

## 다음 일치 항목으로 이동하려면

다음 예시는 다음 `TODO`를 선택하고, 마지막 항목 다음에는 처음부터 다시 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

## 플러그 인의 문자열을 검색하려면

문서에 없는 문자열에도 정규식을 사용할 수 있습니다.

다음 예시는 선택한 텍스트에 있는 모든 숫자를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str;
	LPCWSTR pszStart = NULL, pszEnd = NULL, pszNext = buf.data();
	do {
		FIND_REGEX_INFO fri = { 0 };
		fri.cbSize = sizeof( fri );
		fri.pszRegex = L"\\d+";
		fri.pszText = pszNext;
		fri.ppszStart = &pszStart;
		fri.ppszEnd = &pszEnd;
		fri.ppszNext = &pszNext;
		if( !Editor_FindRegex( hwndView, &fri ) )  break;
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

## 파일을 검색하려면

[`Editor_FindInFiles`](../macro/editor_findinfiles)는 열려 있지 않은 파일을 검색합니다. EmEditor는 일치하는 항목을 활성 문서 대신 표시하므로, 이 예시는 먼저 새 문서를 만듭니다. 멤버 `nTotalCount`는 일치하는 항목의 수를 반환합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );   // 결과가 활성 문서를 대체합니다
	if( !Editor_FindInFiles( m_hWnd, &gi ) )  return;   // 사용자가 검색을 중지했음

	WCHAR sz[80];
	swprintf_s( sz, L"%I64u matches", gi.nTotalCount );
	Editor_SetStatusW( m_hWnd, sz );
}
```

검색이 끝나면 일치하는 항목이 표시된 문서가 활성 문서가 됩니다. 이 문서를 처리하려면 `m_hWnd`를 사용하십시오. 각 줄에는 경로, 줄 번호, 해당 줄의 텍스트가 표시됩니다. 검색할 폴더와 파일 형식은 `pszPath`에 지정합니다.

## 참조

- [Editor\_FindReplace](../macro/editor_findreplace)
- [Editor\_BatchFindReplace](../macro/editor_batchfindreplace)
- [Editor\_FindInFiles](../macro/editor_findinfiles)
- [정규식 구문](../../howto/search/search_regexp_syntax)
- [책갈피와 윤곽 (튜토리얼)](mark_text)
