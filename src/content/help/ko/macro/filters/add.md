# Add 메서드 (Filters 컬렉션)

목록의 끝에 필터를 추가합니다.

### \[JavaScript\]

```javascript
list.Add( strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
list.Add strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ]
```

## 매개 변수

`strFilter`

검색할 문자열을 지정합니다.

`bEnabled`

이 필터를 사용할지 여부를 지정합니다.

`iColumn`

검색할 텍스트 열의 인덱스를 1부터 시작하는 값으로 지정합니다. 줄 전체를 검색하려면 0을 지정하고, 텍스트의 시작과 끝을 문자 단위로 `xBegin` 및 `xEnd`에 지정하려면 -1을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeFindLogicalOr | 필터의 수준이 여러 개인 경우 이전 수준에 대한 논리합(논리 OR)을 지정합니다. |
| eeFindNegative | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄을 제외합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceRegExp | 검색 문자열에 정규식을 사용합니다. eeFindReplaceEscSeq와 함께 사용할 수 없습니다. |
| eeFindWholeString | 문자열 전체가 일치하는 경우만 찾습니다. |

`xBegin`

검색할 텍스트의 열 시작 인덱스(논리 문자 단위)를 지정하거나, 텍스트의 마지막 부분을 세어 `xEnd`로 지정하려면 0을 지정합니다. 이 필드를 사용하려면 `iColumn`이 -1이어야 합니다.

`xEnd`

검색할 텍스트의 열 끝 인덱스(논리 문자 단위)를 지정하거나, 나머지 텍스트 전체를 검색하려면 0을 지정합니다. 이 필드를 사용하려면 `iColumn`이 -1이어야 합니다.

`strReplace`

바꿀 문자열을 지정합니다.

`nExFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeExFindBookmarkedOnly | 책갈피가 설정된 줄만 일치시킵니다. 이 플래그는 eeExFindUnbookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFindCrLf | 개행 문자가 CR 및 LF인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindCrOnly | 개행 문자가 CR만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindLfOnly | 개행 문자가 LF만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindMatchNL | 지정한 개행 문자와 일치시킵니다. 이 플래그는 eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly 및/또는 eeExFindNLOthers와 함께 사용해야 합니다. |
| eeExFindNLOthers | 개행 문자가 없는 줄과 일치시킵니다. 이러한 줄에는 파일의 마지막 줄과, 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindUnbookmarkedOnly | 책갈피가 설정되지 않은 줄만 일치시킵니다. 이 플래그는 eeExFindBookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFilterBegin | 시작 필터를 지정합니다. 이 플래그는 eeExFilterEnd와 함께 사용할 수 없습니다. |
| eeExFilterEnd | 종료 필터를 지정합니다. 이 플래그는 eeExFilterBegin과 함께 사용할 수 없습니다. |
| eeExFindLinkFile | `strFilter`가 줄 바꿈으로 구분된 여러 검색 문자열을 포함하는 연결 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 됩니다. `strFilter`는 EmEditor 설치 경로로부터의 상대 경로일 수 있으며, %USERPROFILE%과 같은 환경 변수를 포함할 수 있습니다. 실행 중인 매크로 폴더의 파일을 지정하려면 다음 형식을 사용하십시오.<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)과 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |

## 참고

`xEnd` 위치의 문자는 검색하지 않습니다. 예를 들어 처음 5글자를 검색하려면 `xBegin`에 1, `xEnd`에 6을 지정합니다. 마지막 5글자를 검색하려면 0과 6을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 "apple" 또는 "cherry"가 포함된 줄만 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "cherry", true, 0, eeFindLogicalOr );
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다. `strReplace` 및 `nExFlags` 매개 변수는 버전 19.9에서 추가되었습니다.
