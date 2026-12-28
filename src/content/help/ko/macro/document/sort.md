# Sort 메서드 (Document 개체)

문서를 정렬합니다.

### \[JavaScript\]

```javascript
document.Sort( strColumns, flags, strLocale );
```

### \[VBScript\]

```vbscript
document.Sort strColumns, flags, strLocale
```

## 매개 변수

`strColumns`

CSV 문서가 활성 상태인 경우 쉼표로 구분된 1부터 시작하는 열 인덱스와 플래그의 조합을 포함하는 문자열을 지정합니다. 문자열은 비어 있으면 안 됩니다.

구문:

\[n >\] 옵션 (+/-) \[, n > 옵션 (+/-) , ...\]

n>: CSV 문서의 지정한 열을 정렬할 때 1 이상의 정수 뒤에 '>' 기호를 붙입니다. CSV가 아닌 문서에서 줄 전체를 정렬할 때는 이 필드를 생략할 수 있습니다.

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
| Y | 유사도로 정렬합니다. |

(+/-): 아래 표에서 정렬 옵션 중 하나를 선택합니다. R, V, Y에서는 이 필드를 생략합니다.

|     |     |
| --- | --- |
| + | 오름차순. |
| - | 내림차순. |

예:

|     |     |
| --- | --- |
| A+ | 줄 전체의 텍스트를 오름차순으로 정렬합니다. |
| N- | 줄 전체의 숫자를 내림차순으로 정렬합니다. |
| 1>A+,3>N- | 열 1의 텍스트를 오름차순으로 정렬한 다음 열 3의 숫자를 내림차순으로 정렬합니다. |
| 1>A+,3>D-,2>W- | 열 1의 텍스트를 오름차순으로 정렬하고, 열 3의 날짜 및 시간을 내림차순으로 정렬한 다음, 열 2의 문자열을 단어 수의 내림차순으로 정렬합니다. |

`flags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeRemoveDuplicates | eeSortColumns도 지정한 경우 지정한 줄에 같은 셀이 있는 열을 제거합니다. |
| eeSortBinaryComparison | 로캘 정보를 무시하는 더 빠른 이진 정렬 알고리즘을 사용하여 정렬합니다. |
| eeSortColumns | 열을 정렬합니다. 지정하지 않으면 메서드는 줄을 정렬합니다. strColumns에는 키를 하나만 지정할 수 있으며, eeSortSelectionOnly는 지정할 수 없습니다. |
| eeSortDigitGrouping | 숫자의 자릿수 그룹화를 허용합니다. |
| eeSortDigitsAsNumbers | 알파벳순으로 정렬하는 경우에도 숫자를 수치로 정렬합니다. 앞에 오는 음수 부호와 소수점은 숫자의 일부로 취급하지 않습니다. |
| eeSortGroupIdentical | 출현 횟수로 정렬할 때 동일한 문자열을 그룹화합니다. |
| eeSortIgnoreCase | 대/소문자를 무시합니다. |
| eeSortIgnoreKanaType | 히라가나와 가타카나 문자를 같은 것으로 비교합니다. |
| eeSortIgnoreNonSpace | 공백을 차지하지 않는 문자(비간격 문자)를 무시합니다. |
| eeSortIgnoreSymbols | 기호를 무시합니다. |
| eeSortIgnoreWidth | 반각 문자와 전각 문자의 차이를 무시합니다. |
| eeSortIgnorePrefix | 숫자로 정렬할 때 앞에 오는 숫자가 아닌 문자를 무시합니다. |
| eeSortInspectNotSelOnly | 세로 선택 영역 또는 다중 선택 영역이 있는 경우에도 줄 전체를 검사합니다. strColumns 매개 변수를 지정하면 이 플래그는 무시됩니다. |
| eeSortLengthView | 길이로 정렬할 때 전각 문자를 2문자로 취급합니다. |
| eeSortMoveCursor | 정렬할 때 커서가 올바른 위치로 이동합니다. |
| eeSortRemoveEmpty | eeSortColumns도 지정한 경우 지정한 줄에 빈 셀이 있는 열을 제거합니다. |
| eeSortSelectionOnly | 선택한 줄만 정렬합니다. |
| eeSortStable | 동일한 레코드의 상대적인 순서를 유지하도록 안정 정렬을 사용합니다. 안정 정렬은 더 느립니다. |
| eeSortStringSort | 하이픈과 아포스트로피를 일반 문자로 취급합니다. |
| eeSortUnquoteCells | 정렬하기 전에 CSV 셀의 바깥쪽 따옴표를 제거합니다. strColumns에 열 번호를 지정해야 합니다. |

`strLocale`

정렬에 사용할 로캘을 지정합니다(예: "en-US"). 비어 있으면 사용자 지정 대화 상자의 "정렬" 탭에서 지정한 로캘이 사용됩니다.

## 예시

### \[JavaScript\]

다음 예시는 대/소문자를 구분하지 않고 모든 줄을 오름차순으로 정렬합니다.

```javascript
document.Sort( "A+", eeSortIgnoreCase );
```

다음 예시는 CSV 문서를 열 3의 숫자를 기준으로 내림차순으로 정렬합니다. 첫 번째 줄은 맨 위에 그대로 있습니다.

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
```

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
