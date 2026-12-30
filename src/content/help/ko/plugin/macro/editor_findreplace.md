# Editor\_FindReplace

문자열을 검색하거나 바꿉니다. 이 인라인 함수를 사용하거나 [EE\_FIND\_REPLACE](../message/ee_find_replace) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_FindReplace( HWND hwnd, UINT64 nFlags, LPCWSTR pszFind, LPCWSTR pszReplace, UINT64* pnCount, UINT64* pnMatchedLines );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_AROUND | 텍스트의 시작/끝으로 이동합니다. |
| FLAG\_FIND\_BOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. 버전 17.4 이상에서 지원됩니다. |
| FLAG\_FIND\_BOOKMARK | 문자열이 일치하는 줄에 책갈피를 설정합니다. |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_COUNT | 일치하는 문자열의 개수를 셉니다. |
| FLAG\_FIND\_COUNT\_FREQUENCY | 추출 결과에서 자주 사용하는 문자열의 표를 만듭니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 하며, FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY 중 하나도 지정해야 합니다. 창 탭을 사용하도록 설정해야 합니다. 버전 19.5 이상에서 지원됩니다. |
| FLAG\_FIND\_EMBEDDED\_NL | CSV 문서에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| FLAG\_FIND\_EOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. 버전 17.4 이상에서 지원됩니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_EXTRACT | 일치하는 줄을 새 문서로 추출합니다. |
| FLAG\_FIND\_FILENAMES\_ONLY | 파일 이름만 추출합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_LINE\_ONLY | 검색한 문자열이 포함된 줄 전체만 추출합니다. 이 값은 FLAG\_FIND\_OUTPUT\_DISPLAY와 같습니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_MATCHED\_ONLY | 일치하는 문자열만 추출합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_FUZZY | 유사 일치를 사용합니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_INSERT\_COLUMN | 일치하는 문자열을 CSV 문서의 새 열로 추출합니다. 하나 이상의 열이 선택되어 있어야 합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_LINK\_FILE | `pszFind`가 개행으로 구분된 여러 검색 문자열이 들어 있는 연결된 파일의 경로임을 지정합니다. 단일 문자열을 바꾸는 데에는 사용할 수 없습니다. 버전 21.6 이상에서 지원됩니다. |
| FLAG\_FIND\_LOOKAROUND | 선택 영역만 대상으로 하는 정규식 검색에서 주변(lookaround)을 확인합니다. 버전 17.4 이상에서 지원됩니다. |
| FLAG\_FIND\_NEXT | 커서 위치에서 아래쪽으로 문자열을 검색합니다. 이 플래그를 설정하지 않으면 위쪽으로 검색합니다. |
| FLAG\_FIND\_NO\_OVERLAP | 다음 또는 이전 일치 항목을 찾을 때 겹치는 문자열과 일치하지 않습니다. |
| FLAG\_FIND\_NO\_PROMPT | 문자열을 찾지 못한 경우에도 대화 상자를 표시하지 않습니다. |
| FLAG\_FIND\_NUMBER\_RANGE | 번호 범위와 일치합니다. 이 플래그는 FLAG\_FIND\_ESCAPE 또는 FLAG\_FIND\_REG\_EXP와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_OPEN\_DOC | 같은 프레임 창에서 열려 있는 모든 문서를 검색합니다. |
| FLAG\_FIND\_OUTPUT | 추출 결과를 출력 모음에 목록으로 표시합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_REGEX\_BOOST | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO | 정규식 엔진으로 Onigmo를 사용하며, Ruby 구문을 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 정규식 엔진으로 Onigmo를 사용하며, Perl 구문을 사용합니다. 버전 24.4 이상에서 지원됩니다. |
| FLAG\_FIND\_SAVE\_HISTORY | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| FLAG\_FIND\_SELECT\_ALL | 일치하는 문자열을 모두 선택합니다. |
| FLAG\_FIND\_SEPARATE\_CRLF | CR과 LF를 별도로 취급합니다. |
| FLAG\_FIND\_SEL\_ONLY | 선택 영역에서만 검색합니다. |
| FLAG\_REPLACE\_ALL | 일치하는 항목을 모두 바꿉니다. |
| FLAG\_REPLACE\_SEL\_ONLY | FLAG\_REPLACE\_ALL과 함께 지정하면 선택 영역에서만 바꿉니다. |

`pszFind`

\[in\] 검색할 문자열을 지정합니다.

`pszReplace`

\[in\] 바꿀 문자열을 지정합니다. 바꾸지 않는 경우 이 값은 NULL이어야 합니다. FLAG\_FIND\_EXTRACT를 지정하면 문서는 변경되지 않고, 바뀐 문자열이 추출됩니다. 이 경우 이 값은 NULL이거나 비어 있지 않은 문자열이어야 하며, NULL이 아니면 FLAG\_FIND\_REG\_EXP 또는 FLAG\_FIND\_NUMBER\_RANGE를 지정해야 합니다.

`pnCount`

\[out\] nFlags에 FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT 또는 FLAG\_REPLACE\_ALL이 포함된 경우 일치하는 항목의 개수를 받을 변수에 대한 포인터를 지정합니다. 이 매개 변수는 NULL일 수 있습니다. 함수가 실패하면 변수는 변경되지 않습니다.

`pnMatchedLines`

\[out\] nFlags에 FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT 또는 FLAG\_REPLACE\_ALL이 포함된 경우 일치하는 줄의 수를 받을 변수에 대한 포인터를 지정합니다. 이 매개 변수는 NULL일 수 있습니다. 함수가 실패하면 변수는 변경되지 않습니다.

## 반환 값

검색한 문자열을 찾으면 S\_OK를, 찾지 못하면 S\_FALSE를 반환합니다. 다만 FLAG\_REPLACE\_ALL, FLAG\_FIND\_COUNT, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_BOOKMARK 또는 FLAG\_FIND\_EXTRACT를 지정하면 문자열을 찾지 못해도 S\_OK를 반환합니다. 이 경우에는 일치 항목 수를 확인하십시오. 오류가 발생하면 반환 값은 음수 값입니다. 음수 값에는 사용자가 검색을 취소한 경우의 E\_ABORT와 심각한 오류가 발생한 경우의 E\_FAIL이 있습니다. 구조체의 `cbSize` 멤버가 올바르지 않거나 FLAG\_REPLACE\_ALL 없이 일괄 바꾸기를 지정한 경우에도 E\_FAIL을 반환합니다. 지정한 플래그를 함께 사용할 수 없으면 E\_INVALIDARG를 반환합니다. FLAG\_FIND\_SELECT\_ALL을 지정했는데 다중 선택을 사용하지 않도록 설정되어 있는 경우에도 E\_INVALIDARG를 반환합니다. FLAG\_FIND\_SEL\_ONLY를 지정했는데 아무것도 선택되지 않은 경우에는 E\_NO\_SELECTION을 반환합니다. 빠른 보기 모드에서 바꿀 문자열을 지정한 경우, 편집을 사용하도록 설정하지 않으면 반환 값은 E\_NOTIMPL입니다. FLAG\_FIND\_INSERT\_COLUMN, FLAG\_FIND\_NUMBER\_RANGE, FLAG\_FIND\_FUZZY 또는 FLAG\_FIND\_LINK\_FILE을 지정한 경우에도 E\_NOTIMPL을 반환합니다.

## 예시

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

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 15.7 이상에서 지원됩니다.
