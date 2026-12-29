# Editor 개체

이 개체는 EmEditor 자체입니다. 파일을 열고, 파일 내에서 검색하고, 명령을 실행합니다. 사용하려면 `editor`라고 씁니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`ActiveDocument`](editor_activedocument) | 현재 문서의 Document 개체를 검색합니다. |
| [`Configs`](configs) | Configs 컬렉션을 검색합니다. |
| [`CsvList`](csv_list) | CsvList 컬렉션을 검색하거나 설정합니다. |
| [`Documents`](editor_documents) | 현재 열려 있는 문서의 Documents 컬렉션을 검색합니다. |
| [`EnableTab`](editor_enabletab) | 탭의 사용 여부를 설정하거나 검색합니다. |
| [`filters`](filters) | Filters 컬렉션을 검색합니다. |
| [`FullName`](editor_fullname) | 경로를 포함한 EmEditor 실행 파일(emeditor.exe)의 전체 사양을 검색합니다. |
| [`FuzzyOptions`](fuzzy_options) | FuzzyOptions 개체를 검색합니다. |
| [`LangID`](langid) | 현재 선택된 언어 ID를 검색합니다. |
| [`regex`](regex) | Regex 개체를 검색합니다. |
| [`RegisteredName`](registeredname) | 등록된 이름을 검색합니다. |
| [`Version`](editor_version) | EmEditor의 현재 버전을 나타내는 문자열을 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`BatchFindInFiles`](editor_batchfindinfiles) | 여러 파일에서 여러 문자열을 검색합니다. |
| [`BatchReplaceInFiles`](editor_batchreplaceinfiles) | 여러 파일에서 여러 문자열을 바꿉니다. |
| [`Compare`](compare) | 두 문서를 비교합니다. |
| [`ExecuteCommandByID`](editor_executecommandbyid) | 명령 ID를 나타내는 정수로 식별되는 명령을 실행합니다. |
| [`ExecuteMacro`](editor_executemacro) | 지정한 매크로를 실행합니다. |
| [`ExecutePlugin`](editor_executeplugin) | 지정한 플러그 인을 실행합니다. |
| [`FileDialog`](filedialog) | 사용자가 열 파일의 드라이브, 디렉터리 및 이름을 지정할 수 있는 열기 또는 다른 이름으로 저장 대화 상자를 표시합니다. |
| [`FindInFiles`](editor_findinfiles) | 여러 파일에서 문자열을 검색합니다. |
| [`GetCharType`](get_char_type) | 지정한 문자의 종류를 검색합니다. |
| [`GetFastViewDiffPath`](get_fast_view_diff_path) | 지정한 파일에 대한 빠른 보기 모드의 차이 파일 경로를 검색합니다. |
| [`GetProfileInt`](getprofileint) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 항목의 정수 값을 검색합니다. |
| [`GetProfileString`](getprofilestring) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 항목의 문자열 값을 검색합니다. |
| [`GetUnicodeName`](getunicodename) | 지정한 문자 또는 문자열의 유니코드 이름을 검색합니다. |
| [`Join`](join) | 키 열을 지정하여 JOIN 연산과 비슷한 방법으로 두 CSV 문서를 결합하고 새 문서를 만듭니다. |
| [`NewFile`](editor_newfile) | 새 파일을 만듭니다. |
| [`OpenFile`](editor_openfile) | 기존 파일을 엽니다. |
| [`QueryStatusByID`](editor_querystatusbyid) | 지정한 명령의 현재 상태, 즉 명령이 사용 가능한지와 선택되어 있는지를 검색합니다. |
| [`QueryStringByID`](editor_querystringbyid) | 지정한 명령과 연관된 문자열을 검색합니다. |
| [`RefreshCommonSettings`](refresh_common_settings) | 공통 설정을 다시 불러오고 EmEditor 창을 다시 그립니다. |
| [`ReplaceInFiles`](editor_replaceinfiles) | 여러 파일에서 텍스트를 바꿉니다. |
| [`SaveAll`](editor_saveall) | 현재 열려 있는 모든 파일을 저장합니다. |
| [`SaveCloseAll`](editor_savecloseall) | 열려 있는 모든 파일을 저장하고 닫습니다. |
| [`Stderr`](stderr) | 표준 오류에 문자열을 씁니다. |
| [`WriteProfileInt`](writeprofileint) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에 정수 값을 설정합니다. |
| [`WriteProfileString`](writeprofilestring) | EmEditor 설정에 따라 레지스트리 또는 INI 파일에 문자열 값을 설정합니다. |

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
compare
configs
csv_list
editor_activedocument
editor_batchfindinfiles
editor_batchreplaceinfiles
editor_documents
editor_enabletab
editor_executecommandbyid
editor_executemacro
editor_executeplugin
editor_findinfiles
editor_fullname
editor_newfile
editor_openfile
editor_querystatusbyid
editor_querystringbyid
editor_replaceinfiles
editor_saveall
editor_savecloseall
editor_version
filedialog
filters
fuzzy_options
get_char_type
get_fast_view_diff_path
getprofileint
getprofilestring
getunicodename
join
langid
refresh_common_settings
regex
registeredname
stderr
writeprofileint
writeprofilestring
```
