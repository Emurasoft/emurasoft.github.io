# AddFind 메서드 (Filters 컬렉션)

컬렉션을 `BatchFind` 또는 `BatchFindInFiles` 메서드에서 사용할 수 있도록 검색할 문자열을 추가합니다.

### \[JavaScript\]

```javascript
list.AddFind( strFind [, nFlags [, nExFlags ] ] );
```

### \[VBScript\]

```vbscript
list.AddFind strFind [, nFlags [, nExFlags ] ]
```

## 매개 변수

`strFind`

검색할 문자열을 지정합니다.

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

`nExFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeExFindBookmarkedOnly | 책갈피가 설정된 줄만 일치시킵니다. 이 플래그는 eeExFindUnbookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFindCrLf | 개행 문자가 CR 및 LF인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindCrOnly | 개행 문자가 CR만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |
| eeExFindLfOnly | 개행 문자가 LF만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindLinkFile | `strFind`가 줄 바꿈으로 구분된 여러 검색 문자열을 포함하는 연결 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 됩니다. `strFind`는 EmEditor 설치 경로로부터의 상대 경로일 수 있으며, %USERPROFILE%과 같은 환경 변수를 포함할 수 있습니다. 실행 중인 매크로 폴더의 파일을 지정하려면 다음 형식을 사용하십시오.<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindMatchNL | 지정한 개행 문자와 일치시킵니다. 이 플래그는 eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly 및/또는 eeExFindNLOthers와 함께 사용해야 합니다. |
| eeExFindNLOthers | 개행 문자가 없는 줄과 일치시킵니다. 이러한 줄에는 파일의 마지막 줄과, 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)과 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindUnbookmarkedOnly | 책갈피가 설정되지 않은 줄만 일치시킵니다. 이 플래그는 eeExFindBookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFilterBegin | 시작 필터를 지정합니다. 이 플래그는 eeExFilterEnd와 함께 사용할 수 없습니다. |
| eeExFilterEnd | 종료 필터를 지정합니다. 이 플래그는 eeExFilterBegin과 함께 사용할 수 없습니다. |

## 예시

### \[JavaScript\]

다음 예시는 "apple" 또는 "cherry"가 포함된 줄을 찾아 새 문서로 추출합니다.

```javascript
fs = editor.filters;
fs.AddFind( "apple" );
fs.AddFind( "cherry" );
document.selection.BatchFind( fs, eeFindExtract | eeFindLineOnly );
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
