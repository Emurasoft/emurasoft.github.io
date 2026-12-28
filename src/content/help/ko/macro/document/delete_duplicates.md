# DeleteDuplicates 메서드 (Document 개체)

중복된 줄을 삭제하거나 중복된 줄에 책갈피를 설정합니다.

### \[JavaScript\]

```javascript
nCount = document.DeleteDuplicates( [ strColumns, [ flags ] ] );
```

### \[VBScript\]

```vbscript
nCount = document.DeleteDuplicates( [ strColumns, [ flags ] ] )
```

## 매개 변수

`strColumns`

CSV 문서가 활성 상태인 경우 쉼표로 구분된 1부터 시작하는 열 인덱스를 포함하는 문자열을 지정합니다. 예를 들어 "1,3,5"는 열 1, 3, 5를 의미합니다. 중복을 삭제하거나 책갈피를 설정할 때 지정한 열을 검사합니다. 문자열이 비어 있으면 줄 전체를 검사합니다. CSV가 아닌 문서가 활성 상태이면 이 값은 비어 있어야 합니다. 생략하면 줄 전체를 검사합니다.

`flags`

다음 값의 조합을 지정합니다. 생략하면 플래그가 지정되지 않습니다.

|     |     |
| --- | --- |
| eeAdjacentOnly | 인접한 줄만 검사합니다. 이 플래그는 문서가 이미 정렬되어 있는 경우에 유용합니다. |
| eeBookmark | 중복된 줄에 책갈피를 설정합니다. 이 플래그를 지정하지 않으면 메서드는 중복된 줄을 삭제합니다. |
| eeIgnoreEmptyCells | CSV 문서에서 중복된 줄을 검색할 때 모든 빈 셀을 무시합니다. |
| eeIgnoreEmptyLines | 중복된 줄을 삭제하거나 책갈피를 설정할 때 모든 빈 줄을 무시합니다. |
| eeIncludeAll | 각 중복의 모든 줄을 삭제하거나 책갈피를 설정합니다. |
| eeSortIgnoreCase | 대/소문자를 무시합니다. |
| eeSortInspectSelOnly | 세로 선택 영역 또는 다중 선택 영역이 있는 경우 선택한 문자열만 검사합니다. strColumns 매개 변수를 지정하면 이 플래그는 무시됩니다. |
| eeSortSelectionOnly | 선택한 줄만 검사합니다. |

## 반환 값

반환 값은 발견된 중복 줄의 수입니다.

## 예시

### \[JavaScript\]

다음 예시는 중복된 줄을 삭제하고 그 줄의 수를 표시합니다.

```javascript
nCount = document.DeleteDuplicates();
alert( nCount + " duplicate lines" );
```

다음 예시는 CSV 문서의 열 1만 비교하고, 중복된 줄을 삭제하는 대신 책갈피를 설정합니다.

```javascript
nCount = document.DeleteDuplicates( "1", eeBookmark );
```

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
