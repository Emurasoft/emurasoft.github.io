# Editor\_Sort

문서를 정렬합니다. 이 인라인 함수를 사용하거나 [EE\_SORT](../message/ee_sort) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_Sort( HWND hwnd, UINT nFlags, LPCWSTR pszLocale, int nNumOfColumns, COLUMN_INFO* anColumns, BOOL* pbModified );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| NORM\_IGNORECASE | 대/소문자를 무시합니다. |
| NORM\_IGNOREKANATYPE | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| NORM\_IGNORENONSPACE | 공간을 차지하지 않는 문자(결합 문자)를 무시합니다. |
| NORM\_IGNORESYMBOLS | 기호를 무시합니다. |
| NORM\_IGNOREWIDTH | 반각 문자와 전각 문자의 차이를 무시합니다. |
| SORT\_ASCEND | 오름차순으로 정렬합니다. 이 플래그를 지정하지 않으면 내림차순으로 정렬합니다. |
| SORT\_BINARY\_COMPARISON | 빠른 이진 비교를 사용하여 정렬합니다. 로캘 정보는 무시됩니다. |
| SORT\_COLUMNS | 열을 정렬합니다. 이 값을 지정하지 않으면 메시지는 줄을 정렬합니다. 버전 22.1 이상에서 지원됩니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_DELETE\_DUPLICATE | SORT\_COLUMNS도 지정한 경우 지정한 줄에서 같은 셀을 가진 열을 제거합니다. |
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_DIGIT\_GROUPING | 숫자에서 자릿수 구분 기호를 허용합니다. 버전 22.3 이상에서 지원됩니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_INSPECT\_NOT\_SEL\_ONLY | 세로 선택 영역 또는 다중 선택 영역이 있는 경우에도 줄 전체를 검사합니다. 이 값은 SORT\_REMOVE\_EMPTY와 같은 값이며, SORT\_COLUMNS를 지정한 경우 SORT\_REMOVE\_EMPTY로 해석됩니다. 버전 19.0 이상에서 지원됩니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. 버전 18.9 이상에서 지원됩니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. 버전 18.9 이상에서 지원됩니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_MOVE\_CURSOR | 정렬할 때 커서가 올바른 위치로 이동합니다. 버전 26.1 이상에서 지원됩니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. 버전 19.8 이상에서 지원됩니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REMOVE\_EMPTY | SORT\_COLUMNS도 지정한 경우 지정한 줄에서 빈 셀을 가진 열을 제거합니다. 이 값은 SORT\_INSPECT\_NOT\_SEL\_ONLY와 같은 값입니다. 버전 20.0 이상에서 지원됩니다. 버전 26.5.3 이하에서는 빈 셀을 가진 첫 번째 열만 제거됩니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. 버전 19.0 이상에서 지원됩니다. |
| SORT\_SIMILARITY | 현재 줄과의 유사도로 정렬합니다. 버전 25.3 이상에서 지원됩니다. |
| SORT\_SELECTION\_ONLY | 선택한 줄만 검사합니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_UNQUOTE\_CELLS | CSV 문서의 셀에서 따옴표를 제거한 문자열을 비교합니다. 예를 들어 셀 문자열이 _"a""b"_이면 실제로 비교하는 문자열은 _a"b_가 됩니다. 버전 17.6 이상에서 지원됩니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |

SORT\_COLUMNS를 지정하지 않으면 이 매개 변수에서는 SORT\_SELECTION\_ONLY와 비교 옵션(NORM\_IGNORECASE, NORM\_IGNOREKANATYPE, NORM\_IGNORENONSPACE, NORM\_IGNORESYMBOLS, NORM\_IGNOREWIDTH, SORT\_BINARY\_COMPARISON, SORT\_DIGITSASNUMBERS, SORT\_DIGIT\_GROUPING, SORT\_GROUP\_IDENTICAL, SORT\_IGNORE\_PREFIX, SORT\_INSPECT\_NOT\_SEL\_ONLY, SORT\_LENGTH\_VIEW, SORT\_MOVE\_CURSOR, SORT\_STABLE, SORT\_STRINGSORT, SORT\_UNQUOTE\_CELLS)만 읽히며, 이 옵션은 모든 열에 적용됩니다. 정렬 유형(SORT\_TEXT, SORT\_NUM, SORT\_DATE, SORT\_LENGTH, SORT\_WORDS, SORT\_OCCURRENCE, SORT\_RANDOM, SORT\_REVERSE, SORT\_SIMILARITY, SORT\_IPV4 또는 SORT\_IPV6), SORT\_ASCEND, SORT\_DELETE\_DUPLICATE는 각 [COLUMN\_INFO 구조체](../structure/column_info)의 `nFlags` 멤버에 지정해야 합니다. SORT\_COLUMNS를 지정하면 `nNumOfColumns`는 1이어야 하며, 이 매개 변수는 COLUMN\_INFO 구조체의 `nFlags` 멤버와 조합됩니다.

`pszLocale`

정렬에 사용할 로캘을 지정합니다. 비어 있으면 사용자 지정 대화 상자에서 지정한 로캘이 사용됩니다.

`pbModified`

메시지를 처리하는 동안 문서가 수정되면 TRUE로, 그렇지 않으면 FALSE로 설정되는 변수에 대한 포인터입니다. 이 매개 변수는 NULL일 수 있습니다. 함수가 실패하면 변수는 변경되지 않습니다.

`nNumOfColumns`

`anColumns` 필드에 지정한 열의 수를 지정합니다.

`anColumns`

정렬할 열과 사용할 플래그를 각각 포함하는 [COLUMN\_INFO 구조체](../structure/column_info)의 배열을 지정합니다. 이 필드는 NULL일 수 없습니다.

## 반환 값

줄 또는 열이 정렬되면 S\_OK를, 문서에 필터가 적용되어 있는 경우 등 아무것도 정렬되지 않으면 S\_FALSE를 반환합니다. 음수 값은 실패를 의미합니다. SORT\_SELECTION\_ONLY를 지정했는데 아무것도 선택되지 않은 경우 반환 값은 E\_NO\_SELECTION입니다. `nNumOfColumns`가 0이거나 CSV 문서가 아닌 문서에서 열을 지정한 경우 반환 값은 E\_INVALIDARG입니다. 빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 CSV 문서를 두 번째 열의 숫자가 큰 순서로 정렬합니다. 머리글은 정렬하지 않습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_INFO ci = { 0 };
	ci.iCol = 1;            // 두 번째 열
	ci.nFlags = SORT_NUM;   // 작은 순서로 정렬하려면 SORT_ASCEND를 추가
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
