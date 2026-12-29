# Find 메서드 (Selection 개체)

지정한 문자열을 검색합니다.

### \[JavaScript\]

```javascript
nFound = document.selection.Find( strFind, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Find( strFind, nFlags[, nExFlags] )
```

## 매개 변수

`strFind`

검색할 문자열을 지정합니다. eeExFindNumberRange를 지정하면 이 문자열은 구간 표기법의 숫자 범위입니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindAround | 문서의 끝에 도달하면 문서의 처음으로 이동합니다. |
| eeFindBookmark | 문자열이 일치하는 줄에 책갈피를 설정합니다. |
| eeFindCount | 일치하는 문자열의 출현 횟수를 셉니다. |
| eeFindExtract | 일치하는 줄을 새 문서로 추출합니다. eeFindFileAndLine, eeFindFileNamesOnly, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용합니다. 이러한 플래그를 하나도 함께 사용하지 않으면 eeFindLineOnly로 간주됩니다. |
| eeFindFileAndLine | 파일 이름, 줄 번호 및 검색한 문자열을 포함하는 줄 전체가 결과로 표시됩니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileNamesOnly, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용할 수 없습니다. |
| eeFindFileNamesOnly | 파일 이름만 표시되고, 검색한 문자열을 포함하는 줄 전체는 결과로 표시되지 않습니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용할 수 없습니다. |
| eeFindLineOnly | 검색한 문자열을 포함하는 줄 전체만 결과로 표시됩니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindMatchedOnly 또는 eeFindFileNamesOnly와 함께 사용할 수 없습니다. |
| eeFindMatchedOnly | 일치하는 문자열만 결과로 표시됩니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindFileNamesOnly 또는 eeFindLineOnly와 함께 사용할 수 없습니다. |
| eeFindNext | 커서 위치에서 아래쪽으로 검색합니다. |
| eeFindMatchDotNL | 정규식 "."이 개행 문자와 일치할 수 있습니다. |
| eeFindOutput | 추출 결과를 출력 모음에 목록으로 표시합니다. eeFindExtract와 함께 사용해야 합니다. |
| eeFindPrevious | 커서 위치에서 위쪽으로 검색합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEmbeddedNL | CSV 문서에서 셀에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceOpenDoc | 같은 프레임 창에 열려 있는 모든 문서를 검색합니다. |
| eeFindReplaceQuiet | 문자열을 찾지 못한 경우 상태 표시줄에 메시지를 표시하지 않습니다. |
| eeFindReplaceRegExp | 검색 문자열에 정규식을 사용합니다. eeFindReplaceEscSeq 또는 eeExFindNumberRange와 함께 사용할 수 없습니다. |
| eeFindReplaceSelOnly | 선택 영역에서만 검색합니다. |
| eeFindSaveHistory | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| eeFindSelectAll | 일치하는 모든 문자열을 선택합니다. |

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindBOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. |
| eeExFindCountFrequency | 추출 결과에서 빈도가 높은 문자열의 표를 만듭니다. eeFindExtract와 함께, 그리고 eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용해야 합니다. 창 탭이 사용으로 설정되어 있어야 합니다. |
| eeExFindEOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |
| eeExFindLookaround | 선택 영역만 대상으로 하는 정규식 검색에서 선택 영역 바깥을 둘러봅니다(lookaround). |
| eeExFindNoOverlap | 다음 또는 이전 일치 항목을 찾을 때 겹치는 문자열과 일치시키지 않습니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)을 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |
| eeExFindSeparateCRLF | CR과 LF를 별도로 취급합니다. |

## 반환 값

검색한 문자열을 찾으면 1을, 찾지 못하면 0을 반환합니다. 단, eeFindCount, eeFindBookmark, eeFindSelectAll, eeFindExtract 플래그를 지정한 경우 반환 값은 문서에서 일치하는 문자열의 출현 횟수입니다.

## 참고

검색이 문서의 끝에 도달하면 처음부터 계속할지 묻는 메시지가 나타납니다. 이 메시지 없이 검색하려면 `nFlags`에 eeFindReplaceQuiet를 추가하십시오.

## 예시

### \[JavaScript\]

다음 예시는 다음 숫자를 선택합니다.

```javascript
if( !document.selection.Find( "\\d+", eeFindNext | eeFindReplaceRegExp | eeFindReplaceQuiet ) ) {
	alert( "Not found" );
}
```

다음 예시는 문서에 "apple"이 몇 번 나타나는지 표시합니다.

```javascript
n = document.selection.Find( "apple", eeFindCount | eeFindReplaceCase );
alert( n );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
