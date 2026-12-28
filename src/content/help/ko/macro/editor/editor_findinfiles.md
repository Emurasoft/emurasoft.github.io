# FindInFiles 메서드 (Editor 개체)

여러 파일에서 문자열을 검색합니다. eeFindOutput, eeFindOpenDirect 또는 eeFindOpenFilter를 지정하지 않으면 결과가 현재 창에 표시됩니다. 현재 창을 사용할 때 그 문서가 저장되지 않은 경우 파일을 저장할지 묻는 메시지를 표시합니다.

### \[JavaScript\]

```javascript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] )
```

## 매개 변수

`strFind`

검색할 문자열을 지정합니다.

`strPath`

검색을 시작할 경로를 지정합니다. \* 및 ?와 같은 와일드카드를 포함할 수 있습니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindOpenDirect | 지정한 문자열이 포함된 문서를 직접 엽니다. eeFindOpenFilter 또는 eeFindOutput과 함께 사용할 수 없습니다. |
| eeFindOpenFilter | 지정한 문자열이 포함된 문서를 직접 열고, 지정한 문자열을 필터로 설정합니다. eeFindOpenDirect 또는 eeFindOutput과 함께 사용할 수 없습니다. |
| eeFindOutput | 파일 내 찾기 결과를 출력 모음에 목록으로 표시합니다. eeFindOpenDirect 또는 eeFindOpenFilter와 함께 사용할 수 없습니다. |
| eeFindRecursive | 지정한 경로의 하위 폴더에서 검색합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeFindReplaceIgnoreFiles | `strFilesToIgnore`로 지정한 파일 또는 폴더를 무시합니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 검색합니다. |
| eeFindReplaceRegExp | 정규식을 사용합니다. eeFindReplaceEscSeq와 함께 사용할 수 없습니다. |
| eeFindSaveHistory | 반복 검색을 위해 검색한 문자열을 저장합니다(EmEditor Professional 26.5 이상). |
| eeOpenDetectAll | 모든 인코딩을 감지합니다. |
| eeOpenDetectCharset | HTML/XML 문자 집합을 감지합니다. |
| eeOpenDetectUnicode | 유니코드 서명(BOM)을 감지합니다. |
| eeOpenDetectUTF8 | UTF-8을 감지합니다. |

또한 다음 값 중 하나를 지정할 수 있습니다.

|     |     |
| --- | --- |
| eeFindFileAndMatched | 파일 이름과 일치하는 문자열이 표시됩니다. |
| eeFindFileLineAndMatched | 파일 이름, 줄 번호 및 일치하는 문자열이 표시됩니다. |
| eeFindFileLineTruncated | 파일 이름, 줄 번호 및 일치하는 줄이 표시됩니다. 긴 줄은 잘립니다. |
| eeFindFileNamesOnly | 파일 이름만 표시되고, 검색한 문자열을 포함하는 줄 전체는 결과로 표시되지 않습니다. |
| eeFindLineOnly | 검색한 문자열을 포함하는 줄 전체만 결과로 표시됩니다. |
| eeFindMatchedOnly | 일치하는 문자열만 결과로 표시됩니다. |

`nEncoding`

[**인코딩 상수**](../const/const_encoding)에서 선택하거나
Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다. 0을 지정하거나 생략하면 검색한 파일 이름에 연결된 구성 속성에 지정된 인코딩이 사용됩니다.

`strFilesToIgnore`

`nFlags`에 eeFindReplaceIgnoreFiles가 포함된 경우 무시할 파일 또는 폴더 이름을 지정합니다. \* 및 ?와 같은 와일드카드를 포함할 수 있습니다. 여러 파일을 지정하려면 세미콜론(;)으로 구분합니다.

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindCountFrequency | 추출 결과에서 빈도가 높은 문자열의 표를 만듭니다. eeFindLineOnly 또는 eeFindMatchedOnly와 함께 사용해야 합니다. |
| eeExFindFuzzy | 퍼지 일치를 사용합니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)을 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindOutputEncoding | 파일 이름에 인코딩 이름을 덧붙입니다. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |
| eeExFindSeparateCRLF | CR과 LF를 별도로 처리합니다. |

`nLimit`

일치 항목 수가 이 수에 도달하면 EmEditor는 파일 검색을 중지합니다. 0을 지정하거나 생략하면 EmEditor는 파일 검색을 중지하지 않습니다.

## 반환 값

반환 값은 검색한 모든 파일에서 일치하는 문자열을 포함하는 줄의 총 수입니다.

## 예시

### \[JavaScript\]

다음 예시는 폴더와 그 하위 폴더의 텍스트 파일에서 "apple"을 검색하고 결과를 출력 모음에 표시합니다.

```javascript
n = editor.FindInFiles( "apple", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
alert( n );
```

## 버전

EmEditor Professional 버전 4.02 이상에서 지원됩니다.
