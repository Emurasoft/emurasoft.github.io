# BatchReplaceInFiles 메서드 (Editor 개체)

여러 파일에서 여러 문자열을 바꿉니다.

### \[JavaScript\]

```javascript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] )
```

## 매개 변수

`filters`

검색 문자열과 플래그를 포함하는 [`Filters` 컬렉션](../filters/index)을 지정합니다.

`strPath`

검색을 시작할 경로를 지정합니다. \* 및 ?와 같은 와일드카드를 포함할 수 있습니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindRecursive | 지정한 경로의 하위 폴더에서 검색합니다. |
| eeFindReplaceIgnoreFiles | `strFilesToIgnore`로 지정한 파일 또는 폴더를 무시합니다. |
| eeOpenDetectAll | 모든 인코딩을 감지합니다. |
| eeOpenDetectCharset | HTML/XML 문자 집합을 감지합니다. |
| eeOpenDetectUnicode | 유니코드 서명(BOM)을 감지합니다. |
| eeOpenDetectUTF8 | UTF-8을 감지합니다. |
| eeReplaceBackup | 백업을 저장합니다. eeReplaceKeepOpen과 함께 사용할 수 없습니다. |
| eeReplaceKeepOpen | 수정된 파일을 열어 둡니다. eeReplaceBackup과 함께 사용할 수 없습니다. |

`nEncoding`

[**인코딩 상수**](../const/const_encoding)에서 선택하거나
Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다. 0을 지정하거나 생략하면 검색한 파일 이름에 연결된 구성 속성에 지정된 인코딩이 사용됩니다.

`strFilesToIgnore`

`nFlags`에 eeFindReplaceIgnoreFiles가 포함된 경우 무시할 파일 또는 폴더 이름을 지정합니다. \* 및 ?와 같은 와일드카드를 포함할 수 있습니다. 여러 파일을 지정하려면 세미콜론(;)으로 구분합니다.

`strBackupPath`

`nFlags`에 eeReplaceBackup을 지정한 경우 백업 폴더를 지정합니다. 생략하거나 빈 문자열을 지정하면 백업이 저장되지 않습니다.

`nExFlags`

다음 값의 조합을 지정합니다. 단, eeExFindRegexBoost, eeExFindRegexOnigmo, eeExFindRegexOnigmoPerl 중 하나만 지정할 수 있습니다. 어느 것도 지정하지 않으면 기본 정규식 엔진이 사용됩니다.

|     |     |
| --- | --- |
| eeExFindMulti | **대량 모두 바꾸기**를 수행합니다. 지정하지 않으면 **일괄 모두 바꾸기**를 수행합니다. 자세한 내용은 [**일괄 모두 바꾸기와 대량 모두 바꾸기의 차이점**](../../howto/search/batch_vs_bulk)을 참조하십시오. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |

`nLimit`

일치 항목 수가 이 수에 도달하면 EmEditor는 파일 검색을 중지합니다. 0을 지정하거나 생략하면 EmEditor는 파일 검색을 중지하지 않습니다.

## 반환 값

반환 값은 검색한 모든 파일에서 바뀐 문자열의 총 수입니다.

## 참고

`nFlags`에 eeReplaceKeepOpen을 지정하지 않으면 이 동작은 실행 취소할 수 없습니다.
`nFlags`에 eeReplaceBackup을 지정하여 백업을 저장하는 것이 좋습니다.
백업 폴더에 같은 파일 이름이 있으면 새 백업이 이전 파일을 덮어씁니다.

## 예시

### \[JavaScript\]

다음 예시는 폴더의 텍스트 파일에서 "apple"을 "orange"로, "banana"를 "lemon"으로 바꿉니다. 원본 파일은 백업 폴더에 저장됩니다.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", 0 );
fs.AddReplace( "banana", "lemon", 0 );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

## 버전

EmEditor Professional 버전 20.0 이상에서 지원됩니다.
