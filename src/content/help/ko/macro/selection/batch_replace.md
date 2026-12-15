# BatchReplace 메서드 (Selection 개체)

여러 문자열을 바꿉니다.

### \[JavaScript\]

```javascript
nFound = document.selection.BatchReplace( filters, nFlags, nExFlags );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchReplace( filters, nFlags, nExFlags )
```

## 매개 변수

`filters`

검색 문자열, 바꿀 문자열 및 플래그를 포함하는 [`Filters` 컬렉션](../filters/index)을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindExtract | 일치하는 줄을 새 문서로 추출합니다. eeFindFileAndLine, eeFindFileNamesOnly, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용합니다. 이러한 플래그를 하나도 함께 사용하지 않으면 eeFindLineOnly로 간주됩니다. |
| eeFindFileAndLine | 파일 이름, 줄 번호 및 검색한 문자열을 포함하는 줄 전체가 결과로 표시되지 않습니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileNamesOnly, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용할 수 없습니다. |
| eeFindFileNamesOnly | 파일 이름만 표시되고, 검색한 문자열을 포함하는 줄 전체는 결과로 표시되지 않습니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용할 수 없습니다. |
| eeFindLineOnly | 검색한 문자열을 포함하는 줄 전체만 결과로 표시됩니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindMatchedOnly 또는 eeFindFileNamesOnly와 함께 사용할 수 없습니다. |
| eeFindMatchedOnly | 일치하는 문자열만 결과로 표시됩니다. eeFindExtract와 함께 사용해야 합니다. eeFindFileAndLine, eeFindFileNamesOnly 또는 eeFindLineOnly와 함께 사용할 수 없습니다. |
| eeFindMatchDotNL | 정규식 "."이 개행 문자와 일치할 수 있습니다. |
| eeFindOutput | 추출 결과를 출력 모음에 목록으로 표시합니다. eeFindExtract와 함께 사용해야 합니다. |
| eeFindReplaceEmbeddedNL | CSV 문서에서 셀에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| eeFindReplaceOpenDoc | 같은 프레임 창에 열려 있는 모든 문서를 검색합니다. |
| eeFindReplaceQuiet | 문자열을 찾지 못한 경우 상태 표시줄에 메시지를 표시하지 않습니다. |
| eeFindReplaceSelOnly | 선택 영역에서만 검색합니다. |
| eeFindSaveHistory | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| eeReplaceAll | 한 번에 모두 바꿉니다. |

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindBOL | 정규식 ‘^’가 선택 영역의 시작과 일치할 수 있습니다. |
| eeExFindCountFrequency | 추출 결과에서 빈도가 높은 문자열의 표를 만듭니다. eeFindExtract와 함께, 그리고 eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용해야 합니다. 창 탭이 사용으로 설정되어 있어야 합니다. |
| eeExFindEOL | 정규식 ‘$’가 선택 영역의 끝과 일치할 수 있습니다. |
| eeExFindInsertColumn | 추출된 열에 대한 새 CSV 열을 만듭니다. nFlags에 eeFindExtract를 지정해야 합니다. 새 열은 원래 열의 바로 오른쪽에 삽입됩니다. |
| eeExFindLookaround | 선택 영역만 대상으로 하는 정규식 검색에서 선택 영역 바깥을 둘러봅니다(lookaround). |
| eeExFindMulti | 대량 모두 바꾸기를 수행합니다. 지정하지 않으면 **일괄 모두 바꾸기**를 수행합니다. [**일괄과 대량의 차이점**](../../howto/search/batch_vs_bulk)을 참조하십시오. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |
| eeExFindSeparateCRLF | CR과 LF를 별도로 취급합니다. |

## 반환 값

검색한 문자열을 찾으면 1을, 찾지 못하면 0을 반환합니다. 단, eeFindExtract 또는 eeReplaceAll 플래그를 지정한 경우 반환 값은 문서에서 일치하는 문자열의 출현 횟수입니다.

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
