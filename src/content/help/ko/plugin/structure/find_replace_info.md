# FIND\_REPLACE\_INFO

[EE\_FIND\_REPLACE 메시지](../message/ee_find_replace)에서 사용됩니다.

```cpp
typedef struct _FIND_REPLACE_INFO {
	UINT cbSize;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	UINT64 nCount;
	UINT64 nMatchedLines;
} FIND_REPLACE_INFO;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_FIND\_REPLACE 메시지를 보내기 전에 이 멤버를 sizeof( FIND\_REPLACE\_INFO )로 설정하십시오.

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

`nCount`

\[out\] nFlags에 FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT 또는 FLAG\_REPLACE\_ALL이 포함되어 있으면 일치 횟수를 반환합니다. 이 구조체가 일괄 작업의 항목인 경우 이 필드는 설정되지 않습니다. [BATCH\_INFO](batch_info) 또는 [BATCH\_GREP\_INFO](batch_grep_info) 구조체의 `nTotalCount`를 참조하십시오.

`nMatchedLines`

\[out\] nFlags에 FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT 또는 FLAG\_REPLACE\_ALL이 포함되어 있으면 일치하는 줄 수를 반환합니다. 이 구조체가 일괄 작업의 항목인 경우 이 필드는 설정되지 않습니다. [BATCH\_INFO](batch_info) 또는 [BATCH\_GREP\_INFO](batch_grep_info) 구조체의 `nTotalCount`를 참조하십시오.

## 버전

버전 15.7 이상에서 지원됩니다.
