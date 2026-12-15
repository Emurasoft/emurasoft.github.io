# CombineColumns 메서드 (Document 개체)

CSV 모드에서 지정한 열을 결합합니다.

### \[JavaScript\]

```javascript
document.CombineColumns( iColumn1, iColumn2, nFlags, strInsert, strSortType, nCombineFlags, strLocale );
```

### \[VBScript\]

```vbscript
document.CombineColumns iColumn1, iColumn2, nFlags, strInsert, strSortType, nCombineFlags, strLocale
```

## 매개 변수

`iColumn1`

결합할 첫 번째 열을 지정합니다. 열 번호는 1부터 시작합니다.

`iColumn2`

결합할 마지막 열을 지정합니다.

`nFlags`

다음 값 중 하나를 지정할 수 있습니다. 생략하면 eeColumnConcat이 사용됩니다.

| 값 | 의미 |
| --- | --- |
| eeColumnConcat | `iColumn1`부터 `iColumn2`까지의 열을 연결하며, 필요에 따라 `strInsert`를 구분 기호로 사용합니다. |
| eeColumnCoalesce | `iColumn1`부터 `iColumn2`까지의 열을 비어 있지 않은 첫 번째 값을 사용하여 하나의 열로 결합합니다. |

`strInsert`

열을 연결할 때 구분 기호로 사용할 문자열을 지정합니다. 생략하면 빈 문자열이 사용됩니다.

`strSortType`

플래그를 포함하는 문자열을 지정합니다. 비어 있거나 생략하면 정렬이 수행되지 않습니다.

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
| R | 임의로 정렬합니다. |
| V | 역순으로 정렬합니다. |
| W | 문자열을 단어 수로 정렬합니다. |

(+/-): 아래 표에서 정렬 옵션 중 하나를 선택합니다. R과 V에서는 이 필드를 생략합니다.

|     |     |
| --- | --- |
| + | 오름차순. |
| - | 내림차순. |

예:

|     |     |
| --- | --- |
| A+ | 텍스트를 오름차순으로 정렬합니다. |
| N- | 숫자를 내림차순으로 정렬합니다. |

`nCombineFlags`

다음 값의 조합을 지정할 수 있습니다. 중복된 문자열을 제거하려면 eeRemoveDuplicates를 지정해야 합니다. 다른 플래그는 `strSortType`이 비어 있지 않은 경우에만 지정할 수 있습니다. 이 매개 변수는 생략할 수 있습니다.

|     |     |
| --- | --- |
| eeCombineLinesIgnoreCase | 인접한 중복 셀을 검사할 때 대/소문자를 무시합니다. |
| eeRemoveDuplicates | 중복된 문자열을 제거합니다. |
| eeSortBinaryComparison | 로캘 정보를 무시하는 더 빠른 이진 정렬 알고리즘을 사용하여 정렬합니다. |
| eeSortDigitsAsNumbers | 알파벳순으로 정렬하는 경우에도 숫자를 수치로 정렬합니다. 앞에 오는 음수 부호와 소수점은 숫자의 일부로 취급하지 않습니다. |
| eeSortGroupIdentical | 출현 횟수로 정렬할 때 동일한 문자열을 그룹화합니다. |
| eeSortIgnoreCase | 정렬하는 동안 대/소문자를 무시합니다. |
| eeSortIgnoreKanaType | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| eeSortIgnoreNonSpace | 공백을 차지하지 않는 문자(비간격 문자)를 무시합니다. |
| eeSortIgnoreSymbols | 기호를 무시합니다. |
| eeSortIgnoreWidth | 반각 문자와 전각 문자의 차이를 무시합니다. |
| eeSortIgnorePrefix | 숫자로 정렬할 때 앞에 오는 숫자가 아닌 문자를 무시합니다. |
| eeSortLengthView | 길이로 정렬할 때 전각 문자를 2문자로 취급합니다. |
| eeSortRemoveEmpty | 빈 문자열을 제거합니다. |
| eeSortStable | 동일한 레코드의 상대적인 순서를 유지하도록 안정 정렬을 사용합니다. 안정 정렬은 더 느립니다. |
| eeSortStringSort | 하이픈과 아포스트로피를 일반 문자로 취급합니다. |

`strLocale`

정렬에 사용할 로캘을 지정합니다(예: "en-US"). 비어 있거나 생략하면 사용자 지정 대화 상자의 "정렬" 탭에서 지정한 로캘이 사용됩니다.

## 예시

다음 예시는 열 1과 열 2를 하나의 열로 연결합니다.

### \[JavaScript\]

```javascript
document.CombineColumns( 1, 2 );
```

### \[VBScript\]

```vbscript
document.CombineColumns 1, 2
```

## 버전

EmEditor Professional 버전 19.7 이상에서 지원됩니다.
