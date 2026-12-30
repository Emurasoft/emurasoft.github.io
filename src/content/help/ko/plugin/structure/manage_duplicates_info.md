# MANAGE\_DUPLICATES\_INFO

[EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) 메시지에서 사용됩니다.

```cpp
typedef struct _MANAGE_DUPLICATES_INFO {
	UINT nVer;
	UINT nFlags;
	INT_PTR nFound;
	int nNumOfColumns;
	int* anColumns;
	int nNumOfColumnsToCombine;
	int* anColumnsToCombine;
	LPCWSTR pszInsert;
	UINT nCombineFlags;
	LPCWSTR pszLocale;
} MANAGE_DUPLICATES_INFO;
```

## 필드

`nVer`

이 구조체의 버전을 지정합니다. VER\_MANAGE\_DUPLICATES\_INFO를 지정해야 합니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | 인접한 줄만 검사합니다. 이 플래그는 문서가 이미 정렬되어 있는 경우에 유용합니다. |
| MANAGE\_DUPLICATES\_BOOKMARK | 중복 줄에 책갈피를 설정합니다. 이 플래그를 지정하지 않으면 메시지는 중복 줄을 삭제합니다. |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | 대/소문자를 무시합니다. |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | CSV 문서에서 중복 줄을 삭제하거나 책갈피를 설정할 때 빈 셀을 모두 무시합니다. 여러 열을 지정한 경우 무시되려면 지정한 열의 모든 셀이 비어 있어야 합니다. 버전 17.6 이상에서 지원됩니다. |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | 중복 줄을 삭제하거나 책갈피를 설정할 때 빈 줄을 모두 무시합니다. |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | 각 중복 항목의 모든 줄을 삭제하거나 책갈피를 설정합니다. |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | 세로 선택 영역 또는 다중 선택 영역이 있을 때 선택한 문자열만 검사합니다. 이 상수의 이름은 plugin.h에서 "DUPLIDATES"로 표기되어 있습니다. 버전 19.0 이상에서 지원됩니다. |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | 선택한 줄만 검사합니다. |

`nFound`

함수가 삭제하거나 책갈피를 설정한 줄의 수(이미 책갈피가 설정된 줄 포함)를 설정합니다.

`nNumOfColumns`

`anColumns` 필드에 지정한 열의 수를 지정합니다. 0이면 줄 전체를 검사합니다.

`anColumns`

중복 줄을 검사할 열의 0부터 시작하는 인덱스 배열을 지정합니다. `nNumOfColumns` 필드가 0이면 이 필드는 NULL일 수 있습니다.

`nNumOfColumnsToCombine`

`anColumnsToCombine` 필드에 지정한 열의 수를 지정합니다.

`anColumnsToCombine`

결합할 열의 0부터 시작하는 인덱스 배열을 지정합니다. `nNumOfColumnsToCombine` 필드가 0이면 이 필드는 NULL일 수 있습니다. `nNumOfColumns`가 0보다 큰 경우에만 열이 결합되며, 그렇지 않으면 `anColumnsToCombine`, `pszInsert`, `nCombineFlags`, `pszLocale`은 무시됩니다.

`pszInsert`

CSV 문서에서 세로로 인접한 중복 셀을 결합할 때 삽입할 문자열을 지정합니다. 아무것도 삽입하지 않으려면 빈 문자열을 지정하십시오. 버전 26.5.3 이하에서는 셀을 결합하는 경우 NULL을 지정할 수 없으며, 결합하지 않는 경우에는 NULL을 지정해야 합니다.

`nCombineFlags`

다음 값의 조합을 지정할 수 있습니다. 문자열을 정렬하려면 SORT\_ENABLED를 지정하고, 다른 플래그와 조합하여 정렬 동작을 지정합니다. 중복 문자열을 제거하려면 SORT\_DELETE\_DUPLICATE를 지정해야 합니다.

| 값 | 의미 |
| --- | --- |
| NORM\_IGNORECASE | 대/소문자를 무시합니다. |
| NORM\_IGNOREKANATYPE | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| NORM\_IGNORENONSPACE | 공간을 차지하지 않는 문자(결합 문자)를 무시합니다. |
| NORM\_IGNORESYMBOLS | 기호를 무시합니다. |
| NORM\_IGNOREWIDTH | 반각 문자와 전각 문자의 차이를 무시합니다. |
| SORT\_ASCEND | 오름차순으로 정렬합니다. 이 플래그를 지정하지 않으면 내림차순으로 정렬합니다. |
| SORT\_BINARY\_COMPARISON | 빠른 이진 비교를 사용하여 정렬합니다. 로캘 정보는 무시됩니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_DELETE\_DUPLICATE | 중복 문자열을 제거합니다. |
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_ENABLED | 문자열을 정렬합니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. 버전 18.9 이상에서 지원됩니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. 버전 18.9 이상에서 지원됩니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. 버전 19.8 이상에서 지원됩니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REMOVE\_EMPTY | 빈 문자열을 제거합니다. 버전 20.0 이상에서 지원됩니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. 버전 19.0 이상에서 지원됩니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있으면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
