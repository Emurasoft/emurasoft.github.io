# BatchReplace 메서드 (Selection 개체)

여러 문자열을 바꿉니다.

### \[JavaScript\]

```javascript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] )
```

## 매개 변수

`filters`

검색 문자열, 바꿀 문자열 및 플래그를 포함하는 [`Filters` 컬렉션](../filters/index)을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. eeReplaceAll 또는 eeFindExtract를 지정해야 합니다. 그렇지 않으면 메서드가 실패합니다.

|     |     |
| --- | --- |
| eeFindExtract | 일치하는 문자열을 바꿀 문자열로 바꾼 결과를 추출합니다. `nExFlags`에 eeExFindInsertColumn을 지정하지 않으면 결과가 새 문서로 추출됩니다. 이 경우 각 필터에 정규식 또는 숫자 범위를 사용해야 하며 바꿀 문자열은 비어 있으면 안 됩니다.<br>`nExFlags`에 eeExFindInsertColumn을 지정하면 결과가 새 열로 삽입됩니다. 이 경우 CSV 문서가 활성 상태여야 하고 하나 이상의 열이 선택되어 있어야 합니다. 각 필터에 정규식이나 숫자 범위를 사용하지 않으면 바꿀 문자열은 비어 있어야 하며, 새 열에는 일치하는 문자열이 들어갑니다. |
| eeFindMatchDotNL | 정규식 "."이 개행 문자와 일치할 수 있습니다. |
| eeFindOutput | 추출 결과를 출력 모음에 목록으로 표시합니다. eeFindExtract와 함께 사용해야 합니다. |
| eeFindReplaceEmbeddedNL | CSV 문서에서 셀에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| eeFindReplaceOpenDoc | 같은 프레임 창에 열려 있는 모든 문서를 검색합니다. |
| eeFindReplaceQuiet | 문자열을 찾지 못한 경우 상태 표시줄에 메시지를 표시하지 않습니다. |
| eeFindReplaceSelOnly | 선택 영역에서만 검색합니다. |
| eeReplaceAll | 한 번에 모두 바꿉니다. |

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindBOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. |
| eeExFindEOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. |
| eeExFindInsertColumn | 추출된 열에 대한 새 CSV 열을 만듭니다. nFlags에 eeFindExtract를 지정해야 합니다. 새 열은 원래 열의 바로 오른쪽에 삽입됩니다. |
| eeExFindLookaround | 선택 영역만 대상으로 하는 정규식 검색에서 선택 영역 바깥을 둘러봅니다(lookaround). |
| eeExFindMulti | **대량 모두 바꾸기**를 수행합니다. 지정하지 않으면 **일괄 모두 바꾸기**를 수행합니다. [**일괄과 대량의 차이점**](../../howto/search/batch_vs_bulk)을 참조하십시오. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |
| eeExFindSeparateCRLF | CR과 LF를 별도로 취급합니다. |

## 반환 값

바꾸거나 추출한 일치 문자열의 수를 반환합니다. 문자열을 찾지 못하면 0을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 "apple"을 "banana"로, "banana"를 "apple"로 바꿉니다. eeExFindMulti를 지정하면 이미 바뀐 문자열은 다시 바뀌지 않습니다.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "banana", 0 );
fs.AddReplace( "banana", "apple", 0 );
n = document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
