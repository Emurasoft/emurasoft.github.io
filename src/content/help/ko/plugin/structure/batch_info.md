# BATCH\_INFO

[EE\_FIND\_REPLACE](../message/ee_find_replace) 메시지에서 사용됩니다.

```cpp
typedef struct _BATCH_INFO {
	UINT cbSize;
	UINT nBatchCount;
	UINT64 nBatchFlags;
	UINT64 nTotalCount;
} BATCH_INFO;
```

## 필드

`cbSize`

sizeof( BATCH\_INFO )를 지정합니다.

`nBatchCount`

`lParam`에 지정한 FIND\_REPLACE\_INFO 구조체의 수를 지정합니다. 첫 번째 구조체의 `pszReplace`가 NULL이면 문자열을 검색하기만 합니다. 그렇지 않으면 문자열을 바꾸며, `nBatchFlags`에 FLAG\_REPLACE\_ALL을 지정해야 합니다. 다른 구조체의 `pszReplace`가 NULL이면 문자열을 빈 문자열로 바꿉니다. `pszFind`는 어느 구조체에서도 NULL일 수 없습니다.

`nBatchFlags`

\[in\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_AROUND | 텍스트의 시작/끝으로 이동합니다. |
| FLAG\_FIND\_BOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. |
| FLAG\_FIND\_BOOKMARK | 문자열이 일치하는 줄에 책갈피를 설정합니다. |
| FLAG\_FIND\_COUNT | 일치하는 문자열의 개수를 셉니다. |
| FLAG\_FIND\_COUNT\_FREQUENCY | 추출 결과에서 자주 사용하는 문자열의 표를 만듭니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 하며, FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY 중 하나도 지정해야 합니다. 창 탭을 사용하도록 설정해야 합니다. |
| FLAG\_FIND\_EMBEDDED\_NL | CSV 문서에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| FLAG\_FIND\_EOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. |
| FLAG\_FIND\_EXTRACT | 일치하는 줄을 새 문서로 추출합니다. |
| FLAG\_FIND\_FILENAMES\_ONLY | 파일 이름만 추출합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_LINE\_ONLY | 검색한 문자열이 포함된 줄 전체만 추출합니다. 이 값은 FLAG\_FIND\_OUTPUT\_DISPLAY와 같습니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_MATCHED\_ONLY | 일치하는 문자열만 추출합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_FUZZY | 유사 일치를 사용합니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_LOOKAROUND | 선택 영역만 대상으로 하는 정규식 검색에서 주변(lookaround)을 확인합니다. |
| FLAG\_FIND\_MULTI | **대량 찾기/모두 바꾸기**를 수행합니다. 이 값을 지정하지 않으면 **일괄 찾기/모두 바꾸기**를 수행합니다. 버전 21.7 이상에서 지원됩니다. |
| FLAG\_FIND\_NEXT | 커서 위치에서 아래쪽으로 문자열을 검색합니다. 이 플래그를 설정하지 않으면 위쪽으로 검색합니다. |
| FLAG\_FIND\_NO\_PROMPT | 문자열을 찾지 못한 경우에도 대화 상자를 표시하지 않습니다. |
| FLAG\_FIND\_OPEN\_DOC | 같은 프레임 창에서 열려 있는 모든 문서를 검색합니다. |
| FLAG\_FIND\_OUTPUT | 추출 결과를 출력 모음에 목록으로 표시합니다. FLAG\_FIND\_EXTRACT와 함께 지정해야 합니다. |
| FLAG\_FIND\_REGEX\_BOOST | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO | 정규식 엔진으로 Onigmo를 사용하며, Ruby 구문을 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 정규식 엔진으로 Onigmo를 사용하며, Perl 구문을 사용합니다. 버전 24.4 이상에서 지원됩니다. |
| FLAG\_FIND\_SEPARATE\_CRLF | CR과 LF를 별도로 취급합니다. |
| FLAG\_FIND\_SEL\_ONLY | 선택 영역에서만 검색합니다. |
| FLAG\_FIND\_SELECT\_ALL | 일치하는 문자열을 모두 선택합니다. |
| FLAG\_REPLACE\_ALL | 일치하는 항목을 모두 바꿉니다. |
| FLAG\_REPLACE\_SEL\_ONLY | FLAG\_REPLACE\_ALL과 함께 지정하면 선택 영역에서만 바꿉니다. |

`nTotalCount`

\[out\] nBatchFlags에 FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT 또는 FLAG\_REPLACE\_ALL이 포함되어 있으면 총 일치 횟수를 반환합니다.

## 버전

버전 19.9 이상에서 지원됩니다.
