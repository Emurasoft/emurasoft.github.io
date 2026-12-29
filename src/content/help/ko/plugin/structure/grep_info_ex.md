# GREP\_INFO\_EX

[Editor\_FindInFiles 인라인 함수](../macro/editor_findinfiles), [Editor\_ReplaceInFiles 인라인 함수](../macro/editor_replaceinfiles)( [EE\_FIND\_IN\_FILESW 메시지](../message/ee_find_in_filesw), [EE\_REPLACE\_IN\_FILESW 메시지](../message/ee_replace_in_filesw))에서 사용됩니다.

```cpp
typedef struct _GREP_INFO_EX {
	size_t cbSize;
	UINT nCP;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
	UINT nLimit;
	UINT64 nTotalCount;
	HRESULT hr;
} GREP_INFO_EX;
```

## 필드

`cbSize`

sizeof(GREP\_INFO\_EX)를 지정합니다.

`nCP`

파일을 열 때 사용할 코드 페이지를 지정합니다. 0이면 각 파일의 구성에 지정된 인코딩이 사용됩니다.

| 값 | 의미 |
| --- | --- |
| CODEPAGE\_ANSI | 일반 ANSI |
| CODEPAGE\_UNICODE | 유니코드 리틀 엔디언 |
| CODEPAGE\_UNICODE\_BIGENDIAN | 유니코드 빅 엔디언 |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 일본어 Shift JIS |
| CODEPAGE\_JIS | 일본어 JIS |
| CODEPAGE\_EUC | 일본어 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 일본어 Shift JIS 및 JIS를 감지합니다. |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 일본어 Shift JIS, JIS, EUC를 감지합니다. |
| 기타 | 시스템에서 사용할 수 있는 모든 코드 페이지. |
| CODEPAGE\_DETECT\_UNICODE | 유니코드를 감지합니다. 다른 값과 함께 사용할 수 있습니다. |
| CODEPAGE\_DETECT\_UTF8 | UTF-8을 감지합니다. 다른 값과 함께 사용할 수 있습니다. |
| CODEPAGE\_DETECT\_CHARSET | HTML/XML 문자 집합을 감지합니다. 다른 값과 함께 사용할 수 있습니다. |
| CODEPAGE\_DETECT\_ALL | 모든 코드 페이지를 감지합니다. 다른 값과 함께 사용할 수 있습니다. |

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_COUNT\_FREQUENCY | 결과에서 자주 나오는 문자열의 표를 만듭니다. FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY 중 하나와 함께 사용해야 합니다. FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OPEN\_FILTER와 함께 지정하면 무시됩니다. 버전 19.5 이상에서 지원됩니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. FLAG\_FIND\_REG\_EXP와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_FUZZY | 유사 일치를 사용합니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_IGNORE\_BINARY | 이진 파일을 무시합니다. |
| FLAG\_FIND\_IGNORE\_FILES | `pszFilesToIgnore`로 지정한 파일 또는 폴더를 무시합니다. |
| FLAG\_FIND\_NUMBER\_RANGE | 번호 범위와 일치합니다. 이 플래그는 FLAG\_FIND\_ESCAPE 또는 FLAG\_FIND\_REG\_EXP와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_RECURSIVE | 지정한 경로의 하위 폴더에서도 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. FLAG\_FIND\_ESCAPE와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_REGEX\_BOOST | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO | 정규식 엔진으로 Onigmo를 사용하며, Ruby 구문을 사용합니다. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 정규식 엔진으로 Onigmo를 사용하며, Perl 구문을 사용합니다. 버전 24.4 이상에서 지원됩니다. |
| FLAG\_FIND\_OPEN\_DIRECT | 지정한 문자열이 포함된 문서를 직접 엽니다. FLAG\_FIND\_OPEN\_FILTER 또는 FLAG\_FIND\_OUTPUT과 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OPEN\_FILTER | 지정한 문자열이 포함된 문서를 직접 열고 지정한 문자열을 필터로 설정합니다. FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OUTPUT과 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OUTPUT | 파일에서 찾기 결과를 출력 모음에 목록으로 표시합니다. FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OPEN\_FILTER와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OUTPUT\_ENCODING | 파일 이름에 인코딩 이름을 덧붙입니다. 버전 19.8 이상에서 지원됩니다. |
| FLAG\_FIND\_SAVE\_HISTORY | 검색한 문자열을 기록에 저장합니다. |
| FLAG\_FIND\_SEPARATE\_CRLF | CR과 LF를 별도로 취급합니다. |
| FLAG\_FIND\_SHOW\_IGNORED | 무시된 파일을 결과에 표시합니다. |
| FLAG\_REPLACE\_BACKUP | 백업을 저장합니다. FLAG\_REPLACE\_KEEP\_OPEN과 함께 사용할 수 없습니다. |
| FLAG\_REPLACE\_KEEP\_OPEN | 수정한 파일을 열어 둡니다. FLAG\_REPLACE\_BACKUP과 함께 사용할 수 없습니다. |

또한 다음 값 중 하나를 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 파일 이름과 일치하는 문자열이 표시됩니다. 버전 20.4 이상에서 지원됩니다. |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 파일 이름, 줄 번호 및 일치하는 문자열이 표시됩니다. 버전 20.4 이상에서 지원됩니다. |
| FLAG\_FIND\_TRUNCATE | 파일 이름, 줄 번호 및 일치하는 줄이 표시됩니다. 긴 줄은 잘립니다. 버전 25.4 이상에서 지원됩니다. |
| FLAG\_FIND\_FILENAMES\_ONLY | 파일 이름만 표시되며, 검색한 문자열이 포함된 줄 전체는 결과로 표시되지 않습니다. |
| FLAG\_FIND\_LINE\_ONLY | 검색한 문자열이 포함된 줄 전체만 결과로 표시됩니다. |
| FLAG\_FIND\_MATCHED\_ONLY | 일치하는 문자열만 결과로 표시됩니다. |

`pszFind`

검색할 문자열을 지정합니다.

`pszReplace`

파일에서 바꾸기를 할 때 바꿀 문자열을 지정합니다.

`pszPath`

검색할 경로를 지정합니다. \* 및 ? 같은 와일드카드를 포함할 수 있습니다.

`pszBackupPath`

파일에서 바꾸기를 할 때 `nFlags`에 FLAG\_REPLACE\_BACKUP이 포함되어 있으면 백업 폴더를 지정합니다.

`pszFilesToIgnore`

`nFlags`에 FLAG\_FIND\_IGNORE\_FILES가 포함되어 있으면 무시할 파일 또는 폴더 이름을 지정합니다. \* 및 ? 같은 와일드카드를 포함할 수 있습니다. 여러 파일을 지정하려면 세미콜론(;)으로 구분하십시오.

`nLimit`

일치 항목 수가 이 수에 도달하면 EmEditor는 파일 검색을 중지합니다. 0을 지정하면 EmEditor는 파일 검색을 중지하지 않습니다.

`nTotalCount`

반환 시 이 필드는 검색한 모든 파일에서 일치하는 문자열이 나타난 총 횟수를 받습니다. 파일에서 바꾸기에 사용하지 않는 경우 반환 값은 검색한 모든 파일에서 일치하는 문자열이 포함된 줄의 총 수입니다. 오류가 발생하면 이 필드는 변경되지 않습니다.

`hr`

이 필드에는 결과 값이 채워지며, 음수 값은 오류를 나타냅니다. 오류 값에는 다음 값이 포함됩니다.

| 값 | 의미 |
| --- | --- |
| E\_WRONG\_NUM\_FORMAT | 숫자/IP 주소 범위의 형식이 잘못되었습니다. |
| E\_REGEX\_UNKNOWN | 정규식 엔진에서 알 수 없는 오류가 발생했습니다. |
| E\_ABORT | 사용자가 검색을 중단했습니다. |
| E\_INVALIDARG | 백업 폴더를 사용할 수 없습니다. |

## 버전

EmEditor Professional 버전 15.7 이상에서 지원됩니다. 단, `nLimit` 필드는 버전 18.1에서, `nTotalCount` 필드는 버전 20.0에서, `hr` 필드는 버전 20.6에서 추가되었습니다.
