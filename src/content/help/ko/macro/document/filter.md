# Filter 메서드 (Document 개체)

지정한 문자열과 설정으로 문서를 필터링합니다.

### \[JavaScript\]

```javascript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] );
```

### \[VBScript\]

```vbscript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] )
```

## 매개 변수

`strFilter`

검색할 문자열을 지정합니다. 빈 문자열을 지정하고 ExFlags가 0이면 현재 필터가 중단됩니다.

`iColumn`

검색할 텍스트의 열의 1부터 시작하는 인덱스를 지정합니다. 줄 전체를 검색하려면 0을, 텍스트의 시작과 끝을 문자 단위로 `xBegin`과 `xEnd`로 지정하려면 -1을 지정합니다.

`flags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindContinue | 다음에 호출되는 Filter 메서드가 필터를 지우지 않도록 지정합니다. 이 필터는 이 Filter 메서드를 호출한 직후에는 적용되지 않습니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. eeFindKeepPrevious 플래그와 비슷하지만, Filter 메서드를 호출할 때마다 실제 필터가 적용되지 않으므로 필터 수준이 여러 개인 경우 이 방법이 더 빠르게 작동합니다. |
| eeFindKeepPrevious | Filter 메서드가 새 필터를 적용하기 전에 기존 필터를 지우지 않도록 지정합니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. |
| eeFindLogicalOr | 필터 수준이 여러 개인 경우 이전 수준에 대한 논리합(논리 OR)을 지정합니다. |
| eeFindNegative | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄을 제외합니다. |
| eeFindRemoveLast | 마지막으로 추가된 필터 수준을 제거합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceRegExp | 검색 문자열에 정규식을 사용합니다. eeFindReplaceEscSeq 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. |
| eeFindWholeString | 문자열 전체를 일치시킵니다. |

`xBegin`

검색할 텍스트의 열의 시작 인덱스(논리 문자 단위)를 지정합니다. 텍스트의 마지막 부분을 세어 `xEnd`로 지정하려면 0을 지정합니다. 이 필드를 사용하려면 `iColumn`이 -1이어야 합니다.

`xEnd`

검색할 텍스트의 열의 끝 인덱스(논리 문자 단위)를 지정합니다. 텍스트의 나머지 부분을 모두 검색하려면 0을 지정합니다. 이 필드를 사용하려면 `iColumn`이 -1이어야 합니다.

`ExFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 책갈피가 설정된 줄만 일치시킵니다. 이 플래그는 eeExFindUnbookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFindCrLf | 개행 문자가 CR과 LF인 줄을 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindCrOnly | 개행 문자가 CR만인 줄을 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |
| eeExFindLfOnly | 개행 문자가 LF만인 줄을 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindLinkFile | `strFilter`가 줄 바꿈으로 구분된 여러 검색 문자열을 포함하는 연결된 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 됩니다. `strFilter`는 EmEditor 설치 경로로부터의 상대 경로일 수 있습니다. %USERPROFILE%과 같은 환경 변수를 포함할 수 있습니다. |
| eeExFindMatchNL | 지정한 개행 문자를 일치시킵니다. 이 플래그는 eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly, eeExFindNLOthers 중 하나 이상과 함께 사용해야 합니다. |
| eeExFindNLOthers | 개행 문자가 없는 줄을 일치시킵니다. 이러한 줄에는 파일의 마지막 줄과 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)을 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindUnbookmarkedOnly | 책갈피가 설정되지 않은 줄만 일치시킵니다. 이 플래그는 eeExFindBookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFilterBegin | 시작 필터를 지정합니다. 이 플래그는 eeExFilterEnd와 함께 사용할 수 없습니다. |
| eeExFilterEnd | 끝 필터를 지정합니다. 이 플래그는 eeExFilterBegin과 함께 사용할 수 없습니다. |

`nVisibleLinesAbove`

일치하는 줄 위에 추가로 표시할 줄 수(0~20)를 지정합니다. -1을 지정하면 이전에 사용한 값을 사용합니다. 생략하면 0이 사용됩니다.

`nVisibleLinesBelow`

일치하는 줄 아래에 추가로 표시할 줄 수(0~20)를 지정합니다. -1을 지정하면 이전에 사용한 값을 사용합니다. 생략하면 0이 사용됩니다.

## 반환 값

반환 값은 지정한 문자열과 일치하는 줄의 수입니다. 지정한 문자열이 빈 문자열이고 eeExFindBookmarkedOnly, eeExFindUnbookmarkedOnly, eeExFindMatchNL 중 어느 것도 지정하지 않으면 반환 값은 -1입니다. eeFindContinue를 지정하면 반환 값은 0입니다.

## 참고

`xEnd` 위치의 문자는 검색하지 않습니다. 예를 들어 처음 5글자를 검색하려면 `xBegin`에 1, `xEnd`에 6을 지정합니다. 마지막 5글자를 검색하려면 0과 6을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 "apple" 또는 "cherry"가 포함된 줄만 표시합니다.

```javascript
document.Filter( "apple|cherry", 0, eeFindReplaceRegExp );
```

다음 예시는 CSV 문서에서 열 2가 "Rome"인 줄만 표시합니다.

```javascript
document.Filter( "Rome", 2, eeFindWholeString );
```

다음 예시는 "apple"이 포함된 줄을 숨기고 일치하는 줄의 수를 표시합니다.

```javascript
nCount = document.Filter( "apple", 0, eeFindNegative );
alert( nCount + " lines" );
```

다음 예시는 필터를 제거합니다.

```javascript
document.Filter( "", 0, 0 );
```

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
