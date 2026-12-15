# PivotTable 메서드 (Document 개체)

CSV 문서에서 피벗 테이블을 만듭니다.

### \[JavaScript\]

```javascript
document.PivotTable( iRow, iColumn, iValue, nFlags, strSortRow, nSortRowFlags, strSortColumn, nSortColumnFlags, strLocale, strTotalRowLabel, strTotalColLabel, nDecimalPlaces );
```

### \[VBScript\]

```vbscript
document.PivotTable iRow, iColumn, iValue, nFlags, strSortRow, nSortRowFlags, strSortColumn, nSortColumnFlags, strLocale, strTotalRowLabel, strTotalColLabel, nDecimalPlaces
```

## 매개 변수

`iRow`

새 피벗 테이블의 행으로 확장할 CSV 문서의 열 인덱스를 1부터 시작하는 값으로 지정합니다.

`iColumn`

새 피벗 테이블의 열로 확장할 CSV 문서의 열 인덱스를 1부터 시작하는 값으로 지정합니다.

`iValue`

새 피벗 테이블의 값으로 확장할 CSV 문서의 열 인덱스를 1부터 시작하는 값으로 지정합니다.

`nFlags`

eePivotType 값 중 하나를 지정하며, 필요에 따라 eePivotTotalRows 및/또는 eePivotTotalColumns와 조합할 수 있습니다.

|     |     |
| --- | --- |
| eePivotTypeCount | 값의 개수. |
| eePivotTypeSum | 값의 합계. |
| eePivotTypeAverage | 값의 평균. |
| eePivotTypeMax | 가장 큰 값. |
| eePivotTypeMin | 가장 작은 값. |
| eePivotTotalRows | 행의 합계 값을 표시합니다. |
| eePivotTotalColumns | 열의 합계 값을 표시합니다. |

`strSortRow`

행에 적용할 플래그를 포함하는 문자열을 지정합니다. 비어 있거나 생략하면 정렬이 수행되지 않습니다.

구문:

옵션 (+/-)

옵션: 아래 표에서 정렬 옵션 중 하나를 선택합니다.

|     |     |
| --- | --- |
| A | 텍스트를 정렬합니다. |
| D | 날짜 및 시간을 정렬합니다. |
| I | IPv4 주소를 정렬합니다. |
| P | IPv6 주소를 정렬합니다. |
| L | 문자열을 문자 수로 정렬합니다. |
| N | 숫자를 정렬합니다. |
| O | 출현 횟수로 정렬합니다. |
| W | 문자열을 단어 수로 정렬합니다. |

(+/-): 아래 표에서 정렬 옵션 중 하나를 선택합니다.

|     |     |
| --- | --- |
| + | 오름차순. |
| - | 내림차순. |

예:

|     |     |
| --- | --- |
| A+ | 텍스트를 오름차순으로 정렬합니다. |
| N- | 숫자를 내림차순으로 정렬합니다. |

`nSortRowFlags`

행에 적용할 다음 값의 조합을 지정할 수 있습니다. 이 플래그는 `strSortRow`가 비어 있지 않은 경우에만 지정할 수 있습니다. 이 매개 변수는 생략할 수 있습니다.

|     |     |
| --- | --- |
| eeSortBinaryComparison | 로캘 정보를 무시하는 더 빠른 이진 정렬 알고리즘을 사용하여 정렬합니다. |
| eeSortDigitsAsNumbers | 알파벳순으로 정렬하는 경우에도 숫자를 수치로 정렬합니다. 앞에 오는 음수 부호와 소수점은 숫자의 일부로 취급하지 않습니다. |
| eeSortGroupIdentical | 출현 횟수로 정렬할 때 동일한 문자열을 그룹화합니다. |
| eeSortIgnoreCase | 대/소문자를 무시합니다. |
| eeSortIgnoreKanaType | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| eeSortIgnoreNonSpace | 공백을 차지하지 않는 문자(비간격 문자)를 무시합니다. |
| eeSortIgnoreSymbols | 기호를 무시합니다. |
| eeSortIgnoreWidth | 반각 문자와 전각 문자의 차이를 무시합니다. |
| eeSortIgnorePrefix | 숫자로 정렬할 때 앞에 오는 숫자가 아닌 문자를 무시합니다. |
| eeSortLengthView | 길이로 정렬할 때 전각 문자를 2문자로 취급합니다. |
| eeSortStable | 동일한 레코드의 상대적인 순서를 유지하도록 안정 정렬을 사용합니다. 안정 정렬은 더 느립니다. |
| eeSortStringSort | 하이픈과 아포스트로피를 일반 문자로 취급합니다. |

`strSortColumn`

열에 적용할 플래그를 포함하는 문자열을 지정합니다. 형식은 `strSortRow` 매개 변수와 같습니다. 비어 있거나 생략하면 정렬이 수행되지 않습니다.

`nSortColumnFlags`

열에 적용할 값을 지정할 수 있습니다. 이 플래그는 `nSortRowFlags`와 같으며 `strSortColumn`이 비어 있지 않은 경우에만 지정할 수 있습니다. 이 매개 변수는 생략할 수 있습니다.

`strLocale`

정렬에 사용할 로캘을 지정합니다(예: "en-US"). 비어 있거나 생략하면 사용자 지정 대화 상자의 "정렬" 탭에서 지정한 로캘이 사용됩니다.

`strTotalRowLabel`

행의 합계 값에 대한 제목 레이블을 지정합니다. 이 매개 변수는 `nFlags` 매개 변수에 `eePivotTotalRows`를 지정한 경우에만 사용됩니다.

`strTotalColLabel`

열의 합계 값에 대한 제목 레이블을 지정합니다. 이 매개 변수는 `nFlags` 매개 변수에 `eePivotTotalColumns`를 지정한 경우에만 사용됩니다.

`nDecimalPlaces`

값의 소수 자릿수를 지정합니다.

## 예시

CSV 문서의 첫 번째 열을 새 피벗 테이블의 행으로, 두 번째 열을 열로, 세 번째 열을 값으로 설정하여 피벗 테이블을 만듭니다. 더 빠른 이진 정렬 알고리즘으로 행과 열 모두의 텍스트를 오름차순으로 정렬합니다. 총합계를 표시합니다.

### \[JavaScript\]

```javascript
document.PivotTable( 1, 2, 3, eePivotTypeSum | eePivotTotalRows | eePivotTotalColumns, "A+", eeSortBinaryComparison, "A+", eeSortBinaryComparison, "", "Grand Total", "Grand Total" );
```

### \[VBScript\]

```vbscript
document.PivotTable 1, 2, 3, eePivotTypeSum Or eePivotTotalRows Or eePivotTotalColumns, "A+", eeSortBinaryComparison, "A+", eeSortBinaryComparison, "", "Grand Total", "Grand Total"
```

## 버전

EmEditor Professional 버전 21.4 이상에서 지원됩니다.
