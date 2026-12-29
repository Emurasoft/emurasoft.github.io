# Editor\_PivotTable

CSV 문서에서 피벗 테이블을 만듭니다. 이 인라인 함수를 사용하거나 [EE\_PIVOT\_TABLE](../message/ee_pivot_table) 메시지를 명시적으로 보낼 수 있습니다.

피벗 테이블은 문서의 텍스트를 대체합니다. 머리글 줄 수는 문서의 현재 머리글 설정에 따릅니다. 머리글이 꺼져 있으면 첫 번째 줄은 데이터로 사용됩니다. 필터가 적용되어 있으면 반환 값은 E\_FAIL입니다.

```cpp
HRESULT Editor_PivotTable( HWND hwnd, int iRow, int iColumn, int iValue, UINT nFlags, UINT nSortRow, UINT nSortColumn, LPCWSTR pszLocale, LPCWSTR pszTotalRowLabel, LPCWSTR pszTotalColLabel, int nDecimalPlaces );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iRow`

새 피벗 테이블의 행으로 확장할 CSV 문서의 열 인덱스를 지정합니다. 첫 번째 열은 0입니다.

`iColumn`

새 피벗 테이블의 열로 확장할 CSV 문서의 열 인덱스를 지정합니다. 첫 번째 열은 0입니다. -1이면 피벗 테이블에는 값의 열이 하나만 있습니다.

`iValue`

새 피벗 테이블의 값으로 확장할 CSV 문서의 열 인덱스를 지정합니다. 첫 번째 열은 0입니다. -1이면 `iColumn`으로 지정한 열이 사용됩니다. `iColumn`과 `iValue`를 둘 다 -1로 지정할 수는 없습니다.

`nFlags`

PIVOT\_TYPE\_\* 값 중 하나를 지정하며, PIVOT\_FLAG\_\* 값과 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| PIVOT\_TYPE\_COUNT | 값의 개수입니다. |
| PIVOT\_TYPE\_SUM | 값의 합계입니다. |
| PIVOT\_TYPE\_AVERAGE | 값의 평균입니다. |
| PIVOT\_TYPE\_MAX | 가장 큰 값입니다. |
| PIVOT\_TYPE\_MIN | 가장 작은 값입니다. |
| PIVOT\_FLAG\_TOTAL\_ROW | 각 행의 합계가 있는 열을 추가합니다. `iColumn`이 -1이면 이 플래그는 무시됩니다. |
| PIVOT\_FLAG\_TOTAL\_COL | 각 열의 합계가 있는 줄을 추가합니다. |

`nSortRow`

행에 적용할 정렬 플래그의 조합을 지정합니다. 0이면 정렬하지 않습니다.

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
| SORT\_DIGITSASNUMBERS | 알파벳 순으로 정렬할 때에도 숫자를 수치로 정렬합니다. |
| SORT\_ENABLED | 정렬을 사용합니다. 이 플래그를 지정하지 않으면 정렬하지 않습니다. |
| SORT\_IGNORE\_PREFIX | 오름차순 정렬 또는 내림차순 정렬 명령을 사용할 때 앞에 있는 숫자가 아닌 문자를 무시합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. |
| SORT\_LENGTH | 문자 수로 문자열을 정렬합니다. |
| SORT\_LENGTH\_VIEW | 최단길이부터 최장길이로 정렬 또는 최장길이부터 최단길이로 정렬 명령을 사용할 때 전각 문자를 2문자로 취급합니다. |
| SORT\_NUM | 숫자를 정렬합니다. 버전 26.5.3 이하에서는 이 값을 지정하면 E\_INVALIDARG가 반환됩니다. 대신 SORT\_TEXT를 SORT\_DIGITSASNUMBERS와 함께 사용하십시오. |
| SORT\_GROUP\_IDENTICAL | 출현 빈도로 정렬할 때 동일한 문자열을 그룹으로 묶습니다. SORT\_OCCURRENCE와 함께 지정해야 합니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_STABLE | 안정적 정렬을 사용합니다. 안정적 정렬은 레코드의 상대적인 순서를 유지합니다. 안정적 정렬은 일반적으로 더 느립니다. |
| SORT\_STRINGSORT | 문장 부호를 기호와 같게 취급합니다. |
| SORT\_TEXT | 텍스트를 정렬합니다. |
| SORT\_WORDS | 단어 수로 문자열을 정렬합니다. |

`nSortColumn`

열에 적용할 정렬 플래그의 조합을 지정합니다. 0이면 정렬하지 않습니다. 플래그는 `nSortRow` 매개 변수와 같습니다.

`pszLocale`

정렬에 사용할 로캘을 지정합니다(예: "en-US"). 비어 있거나 생략하면 **사용자 지정** 대화 상자의 **정렬** 페이지에서 지정한 로캘이 사용됩니다.

`pszTotalRowLabel`

행 합계 값의 머리글 레이블을 지정합니다. 이 매개 변수는 `nFlags` 매개 변수에 PIVOT\_FLAG\_TOTAL\_ROW를 지정한 경우에만 사용됩니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`pszTotalColLabel`

열 합계 값의 머리글 레이블을 지정합니다. 이 매개 변수는 `nFlags` 매개 변수에 PIVOT\_FLAG\_TOTAL\_COL을 지정한 경우에만 사용됩니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`nDecimalPlaces`

값의 소수 자릿수를 지정합니다. 0이면 모든 값을 정수로 읽으며, 각 셀의 소수점 뒤의 숫자는 무시됩니다. PIVOT\_TYPE\_COUNT는 이 값을 사용하지 않습니다.

## 반환 값

실패하면 반환 값은 음수 값입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 첫 번째 열(행)과 두 번째 열(열)의 값마다 세 번째 열의 합계를 구한 피벗 테이블을 만듭니다. 열 번호는 0부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nSort = SORT_ENABLED | SORT_ASCEND | SORT_TEXT;
	Editor_PivotTable( hwndView, 0, 1, 2, PIVOT_TYPE_SUM | PIVOT_FLAG_TOTAL_ROW | PIVOT_FLAG_TOTAL_COL, nSort, nSort, L"", L"Total", L"Total", 0 );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 21.4 이상에서 지원됩니다.
