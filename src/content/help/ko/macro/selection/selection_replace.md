# Replace 메서드 (Selection 개체)

문서에서 문자열을 바꿉니다.

### \[JavaScript\]

```javascript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] )
```

## 매개 변수

`strFind`

검색할 문자열을 지정합니다. eeExFindNumberRange를 지정하면 이 문자열은 구간 표기법의 숫자 범위입니다.

`strReplace`

바꿀 문자열을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindAround | 문서의 끝에 도달하면 문서의 처음으로 이동합니다. |
| eeFindExtract | 일치하는 문자열을 `strReplace`로 바꾼 결과를 추출합니다. `nExFlags`에 eeExFindInsertColumn을 지정하지 않으면 결과가 새 문서로 추출됩니다. 이 경우 `strFind`에 정규식 또는 숫자 범위를 사용해야 하며 `strReplace`는 비어 있으면 안 됩니다.<br>`nExFlags`에 eeExFindInsertColumn을 지정하면 결과가 새 열로 삽입됩니다. 이 경우 CSV 문서가 활성 상태여야 하고 하나 이상의 열이 선택되어 있어야 합니다. `strFind`에 정규식이나 숫자 범위를 사용하지 않으면 `strReplace`는 비어 있어야 하며, 새 열에는 일치하는 문자열이 들어갑니다. |
| eeFindMatchDotNL | 정규식 "."이 개행 문자와 일치할 수 있습니다. |
| eeFindOutput | 추출 결과를 출력 모음에 목록으로 표시합니다. eeFindExtract와 함께 사용해야 합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEmbeddedNL | CSV 문서에서 셀에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceOpenDoc | 같은 프레임 창에 열려 있는 모든 문서를 검색합니다. |
| eeFindReplaceQuiet | 문자열을 찾지 못한 경우 상태 표시줄에 메시지를 표시하지 않습니다. |
| eeFindReplaceRegExp | strFind에 정규식을 사용합니다. eeFindReplaceEscSeq 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. 이 플래그를 eeFindExtract와 함께 사용하면 일치 결과가 strReplace로 바뀝니다. |
| eeFindReplaceSelOnly | 선택 영역에서만 바꿉니다. |
| eeFindSaveHistory | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| eeReplaceAll | 한 번에 모두 바꿉니다. |
| eeReplaceSelOnly | 선택 영역에서만 바꿉니다. (eeFindReplaceSelOnly와 같음) |

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindBOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. |
| eeExFindEOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |
| eeExFindInsertColumn | 추출된 열에 대한 새 CSV 열을 만듭니다. nFlags에 eeFindExtract를 지정해야 합니다. 새 열은 원래 열의 바로 오른쪽에 삽입됩니다. |
| eeExFindLookaround | 선택 영역만 대상으로 하는 정규식 검색에서 선택 영역 바깥을 둘러봅니다(lookaround). |
| eeExFindNoOverlap | 다음 또는 이전 일치 항목을 찾을 때 겹치는 문자열과 일치시키지 않습니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)을 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |
| eeExFindSeparateCRLF | CR과 LF를 별도로 취급합니다. |

## 반환 값

eeReplaceAll 또는 eeFindExtract를 지정하면 바뀐 문자열의 수를 반환합니다. 그렇지 않으면 일치하는 문자열을 찾은 경우 1을, 찾지 못한 경우 0을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 모든 "apple"을 "orange"로 바꾸고 바뀐 문자열의 수를 표시합니다.

```javascript
n = document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
alert( n );
```

다음 예시는 정규식을 사용하여 각 줄의 단어와 숫자의 위치를 서로 바꿉니다.

```javascript
document.selection.Replace( "^(\\w+) (\\d+)$", "\\2 \\1", eeReplaceAll | eeFindReplaceRegExp );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
