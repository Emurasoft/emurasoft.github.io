# AddReplace 메서드 (Filters 컬렉션)

컬렉션을 `BatchReplace` 또는 `BatchReplaceInFiles` 메서드에서 사용할 수 있도록 검색할 문자열과 바꿀 문자열의 쌍을 추가합니다.

### \[JavaScript\]

```javascript
list.AddReplace( strFind, strReplace [, nFlags [, nExFlags ] ] );
```

### \[VBScript\]

```vbscript
list.AddReplace strFind, strReplace [, nFlags [, nExFlags ] ]
```

## 매개 변수

`strFind`

검색할 문자열을 지정합니다.

`strReplace`

바꿀 문자열을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceRegExp | 검색 문자열에 정규식을 사용합니다. eeFindReplaceEscSeq와 함께 사용할 수 없습니다. |

`nExFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeExFindLinkFile | `strFind`가 줄 바꿈으로 구분된 여러 검색 문자열을 포함하는 연결 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 되고, 두 번째 문자열이 바꿀 문자열이 됩니다. `strFind`는 EmEditor 설치 경로로부터의 상대 경로일 수 있으며, %USERPROFILE%과 같은 환경 변수를 포함할 수 있습니다. 실행 중인 매크로 폴더의 파일을 지정하려면 다음 형식을 사용하십시오.<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)과 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |

## 예시

### \[JavaScript\]

다음 예시는 두 단어를 한 번에 바꿉니다.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "cherry", "grape" );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
