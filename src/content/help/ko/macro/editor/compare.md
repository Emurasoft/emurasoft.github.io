# Compare 메서드 (Editor 개체)

두 문서를 비교합니다. 탭이 사용하도록 설정되어 있어야 합니다. 그렇지 않으면 오류가 발생합니다.

### \[JavaScript\]

```javascript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] );
```

### \[VBScript\]

```vbscript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] )
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

|     |     |
| --- | --- |
| eeCompareGenerateReport | 보고서 파일을 생성합니다. strResultFileName에 파일 경로를 지정해야 합니다. |
| eeCompareOpenReport | 보고서 파일을 엽니다. eeCompareGenerateReport도 지정해야 합니다. |
| eeCompareQuality1 | 근처의 줄을 검색하는 가장 빠른 방법입니다. |
| eeCompareQuality2 | 더 빠른 방법입니다. |
| eeCompareQuality3 | 중간 속도입니다. |
| eeCompareQuality4 | 더 정밀한 방법입니다. |
| eeCompareQuality5 | 파일 전체를 (일정한 한도까지) 검색하는 가장 정밀한 방법입니다. |
| eeCompareQuick | 빠르게 비교하며 차이점을 강조 표시하지 않습니다. 이 플래그는 eeCompareQuiet 외의 다른 옵션과 함께 사용할 수 없습니다. |
| eeCompareQuiet | 출력 메시지를 표시하지 않습니다. |
| eeCompareReport3Col | 보고서를 3열 형식으로 출력합니다. |
| eeCompareReportDiffOnly | 같지 않은 줄만 보고합니다. |
| eeCompareReset | 비교 또는 동기 스크롤 모드를 재설정하고 비교 결과를 지웁니다. |
| eeCompareResetAfter | 비교와 보고서 생성 후에 비교 또는 동기 스크롤 모드를 재설정하고 비교 결과를 지웁니다. eeCompareGenerateReport도 지정해야 합니다. |
| eeCompareRestorePos | 완료되면 창 위치를 복원합니다. |
| eeCompareSplitVert | 창을 세로로 분할하여 문서를 표시합니다. |
| eeCompareSplitViewOnly | 비교하지 않고 두 문서를 한 창에 나란히 표시합니다. |
| eeCompareSwitchNoWrap | 줄 바꿈 안 함으로 전환합니다. |
| eeCompareSyncCaret | 커서 위치를 동기화합니다. |
| eeCompareSyncScrollHorz | 가로 스크롤을 동기화합니다. |
| eeCompareSyncScrollOnly | 차이점을 강조 표시하지 않고 비교한 문서를 표시합니다. |
| eeCompareSyncScrollVert | 세로 스크롤을 동기화합니다. |
| eeCompareTileHorz | 문서를 가로로 바둑판식으로 배열합니다. |
| eeCompareTileVert | 문서를 세로로 바둑판식으로 배열합니다. |
| eeIgnoreCases | 대/소문자를 무시합니다. |
| eeIgnoreComments | 구성에서 주석으로 표시된 텍스트를 무시합니다. |
| eeIgnoreEmbeddedSpaces | 줄 안에서 공백이 아닌 첫 문자와 마지막 문자 사이의 공백을 무시합니다. |
| eeIgnoreEncodings | 인코딩의 차이를 무시합니다. |
| eeIgnoreLeadSpaces | 줄 안에서 공백이 아닌 첫 문자 앞의 공백을 무시합니다. |
| eeIgnoreNewlines | 개행 문자의 차이를 무시합니다. |
| eeIgnoreTrailingSpaces | 줄 안에서 공백이 아닌 마지막 문자 뒤의 공백을 무시합니다. |

`strDocument1`

첫 번째 문서를 식별하는 문자열을 지정합니다. 이 값은 파일 이름, 전체 경로를 포함한 파일 이름, 또는 콜론(:) 뒤에 현재 그룹에서의 문서 인덱스를 붙인 형식일 수 있습니다.
예를 들면 "filename.csv", "C:\\data\\filename.csv"(JavaScript의 경우 "C:\\\\data\\\\filename.csv"), ":2"입니다. strDocument1과 strDocument2가 모두 빈 문자열이면 EmEditor가 가장 최근에 사용한 문서를 선택합니다.

`strDocument2`

두 번째 문서를 식별하는 문자열을 지정합니다. 이 값의 형식은 strDocument1과 같습니다.

`strResultFileName`

이 매개 변수와 eeCompareGenerateReport를 지정하면 EmEditor는 비교 보고서를 이 경로(이름 포함)에 저장합니다.

## 반환 값

반환 값은 다음 값 중 하나입니다.

|     |     |
| --- | --- |
| eeDiff | 두 문서가 같지 않습니다. |
| eeMatched | 두 문서가 같습니다. |
| eeMatchedIgnored | 무시된 부분을 제외하면 두 문서가 같습니다. |

## 참고

eeIgnoreCases와 같이 일부 차이를 무시하도록 지정했고 그러한 차이만 있는 경우, 반환 값은 eeMatched가 아니라 eeMatchedIgnored입니다.

EmEditor의 메시지를 표시하지 않고 반환 값을 사용하려면 `nFlags`에 eeCompareQuiet를 추가하십시오.

## 예시

### \[JavaScript\]

다음 예시는 그룹의 첫 번째 문서와 두 번째 문서를 비교합니다.

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "Identical" );
}
```

## 버전

EmEditor Professional 버전 17.7 이상에서 지원됩니다.
