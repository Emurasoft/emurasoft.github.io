# Join 메서드 (Editor 개체)

키 열을 지정하여 JOIN 연산과 비슷한 방법으로 두 CSV 문서를 결합하고 새 문서를 만듭니다. 탭이 사용하도록 설정되어 있어야 합니다. 그렇지 않으면 오류가 발생합니다.

### \[JavaScript\]

```javascript
n = editor.Join( nFlags, strDocument1, strColumn1, strDocument2, strColumn2, strSelect[, strSeparator[, nLimit]] );
```

### \[VBScript\]

```vbscript
n = editor.Join( nFlags, strDocument1, strColumn1, strDocument2, strColumn2, strSelect[, strSeparator[, nLimit]] )
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정할 수 있습니다. eeJoinSimpleMerge, eeJoinContain, eeJoinStartWith, eeJoinEndWith, eeJoinMatchSplitBoth, eeJoinMatchSplitOne은 함께 사용할 수 없습니다.

|     |     |
| --- | --- |
| eeJoinUniqueKey1 | 첫 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| eeJoinUniqueKey2 | 두 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| eeJoinIncludeAll1 | 첫 번째 문서의 모든 줄을 출력에 포함합니다. 첫 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| eeJoinIncludeAll2 | 두 번째 문서의 모든 줄을 출력에 포함합니다. 두 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| eeJoinMatchCase | 대/소문자를 구분합니다. |
| eeJoinSimpleMerge | 키를 비교하지 않고 두 문서를 병합합니다. 이 값을 지정하면 `strColumn1` 및 `strColumn2` 매개 변수는 무시됩니다. |
| eeJoinIgnoreHeadings1 | 첫 번째 문서의 제목을 무시하여 첫 번째 문서의 제목이 병합된 문서에 그대로 유지되도록 합니다. |
| eeJoinIgnoreHeadings2 | 두 번째 문서의 제목을 무시합니다. |
| eeJoinContain | Key1에 Key2가 포함됩니다. |
| eeJoinStartWith | Key1이 Key2로 시작합니다. |
| eeJoinEndWith | Key1이 Key2로 끝납니다. |
| eeJoinMatchSplitBoth | 분할된 두 문자열이 일치합니다. |
| eeJoinMatchSplitOne | Key1이 분할된 Key2와 일치합니다. |
| eeJoinFuzzy | 유사 일치를 사용합니다. 이 플래그는 eeJoinEndWith, eeJoinMatchSplitBoth 또는 eeJoinMatchSplitOne과 함께 사용할 수 없습니다. 이 플래그를 사용하면 처리가 느려집니다. |
| eeJoinSwap | eeJoinContain, eeJoinStartWith, eeJoinEndWith 또는 eeJoinMatchSplitOne도 지정한 경우 Key1과 Key2를 바꿉니다. |

`strDocument1`

첫 번째 문서를 식별하는 문자열을 지정합니다. 이 값은 파일 이름, 전체 경로를 포함한 파일 이름, 또는 콜론(:) 뒤에 현재 그룹에서의 문서 인덱스를 붙인 형식일 수 있습니다.
예를 들면 "filename.csv", "C:\\data\\filename.csv"(JavaScript의 경우 "C:\\\\data\\\\filename.csv"), ":2"입니다.

`strColumn1`

첫 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값은 열의 첫 줄, 콜론(:) 뒤에 열의 인덱스를 붙인 형식, 또는 숫자 범위일 수 있습니다. 예를 들면 "first\_name", ":5", "1-5", "2-"입니다.

`strDocument2`

두 번째 문서를 식별하는 문자열을 지정합니다. 이 값의 형식은 strDocument1과 같습니다.

`strColumn2`

두 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값의 형식은 strColumn1과 같습니다.

`strSelect`

출력 문서에 포함할 열을 선택하는 문자열을 지정합니다. 예: "file1.csv>column1,file2.csv>column2". 앞의 열과 연결하려면 ',' 대신 '+'를 사용하고, 비어 있지 않은 첫 번째 값을 사용하려면 '\|'를 사용합니다.

`strSeparator`

셀을 분할할 때 구분 기호로 사용할 문자열을 지정합니다. eeJoinMatchSplitBoth 또는 eeJoinMatchSplitOne을 지정하지 않으면 이 매개 변수는 무시됩니다.

`nLimit`

셀당 최대 분할 수를 지정합니다. 생략하거나 0을 지정하면 메서드는 분할 수를 제한하지 않습니다. eeJoinMatchSplitBoth 또는 eeJoinMatchSplitOne을 지정하지 않으면 이 매개 변수는 무시됩니다.

## 반환 값

반환 값은 새 문서의 줄 수입니다.

## 예시

### \[JavaScript\]

다음 예시는 열려 있는 두 CSV 문서를 첫 번째 열을 기준으로 조인합니다.

```javascript
n = editor.Join( eeJoinIncludeAll1, "names.csv", ":1", "cities.csv", ":1", "names.csv>:1,names.csv>:2,cities.csv>:2" );
```

## 버전

EmEditor Professional 버전 14.8 이상에서 지원됩니다.
