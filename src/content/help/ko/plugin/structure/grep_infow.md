# GREP\_INFOW

[Editor\_FindInFilesW 인라인 함수](../macro/editor_findinfilesw), [Editor\_ReplaceInFilesW 인라인 함수](../macro/editor_replaceinfilesw)( [EE\_FIND\_IN\_FILESW 메시지](../message/ee_find_in_filesw), [EE\_REPLACE\_IN\_FILESW 메시지](../message/ee_replace_in_filesw))에서 사용됩니다. 이 구조체는 더 이상 사용되지 않습니다. 새 플러그 인은 대신 [GREP\_INFO\_EX 구조체](grep_info_ex)를 사용해야 합니다.

```cpp
typedef struct _GREP_INFOW {
	size_t cbSize;
	UINT nCP;
	UINT nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
} GREP_INFOW;
```

## 필드

`cbSize`

sizeof(GREP\_INFOW)를 지정합니다.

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
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. FLAG\_FIND\_REG\_EXP와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_FILENAMES\_ONLY | 파일 이름만 표시되며, 검색한 문자열이 포함된 줄 전체는 결과로 표시되지 않습니다. FLAG\_FIND\_LINE\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_IGNORE\_FILES | `pszFilesToIgnore`로 지정한 파일 또는 폴더를 무시합니다. |
| FLAG\_FIND\_LINE\_ONLY | 검색한 문자열이 포함된 줄 전체만 결과로 표시됩니다. FLAG\_FIND\_FILENAMES\_ONLY 또는 FLAG\_FIND\_MATCHED\_ONLY와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_MATCHED\_ONLY | 일치하는 문자열만 결과로 표시됩니다. FLAG\_FIND\_FILENAMES\_ONLY 또는 FLAG\_FIND\_LINE\_ONLY와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_RECURSIVE | 지정한 경로의 하위 폴더에서도 검색합니다. |
| FLAG\_FIND\_SAVE\_HISTORY | 검색한 문자열을 기록에 저장합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. FLAG\_FIND\_ESCAPE와 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OPEN\_DIRECT | 지정한 문자열이 포함된 문서를 직접 엽니다. FLAG\_FIND\_OPEN\_FILTER 또는 FLAG\_FIND\_OUTPUT과 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OPEN\_FILTER | 지정한 문자열이 포함된 문서를 직접 열고 지정한 문자열을 필터로 설정합니다. FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OUTPUT과 함께 사용할 수 없습니다. |
| FLAG\_FIND\_OUTPUT | 파일에서 찾기 결과를 출력 모음에 목록으로 표시합니다. FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OPEN\_FILTER와 함께 사용할 수 없습니다. |
| FLAG\_REPLACE\_BACKUP | 백업을 저장합니다. FLAG\_REPLACE\_KEEP\_OPEN과 함께 사용할 수 없습니다. |
| FLAG\_REPLACE\_KEEP\_OPEN | 수정한 파일을 열어 둡니다. FLAG\_REPLACE\_BACKUP과 함께 사용할 수 없습니다. |
| FLAG\_FIND\_IGNORE\_BINARY | 이진 파일을 무시합니다. |
| FLAG\_FIND\_SHOW\_IGNORED | 무시된 파일을 결과에 표시합니다. |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 파일 이름과 일치하는 문자열이 표시됩니다. 버전 20.4 이상에서 지원됩니다. |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 파일 이름, 줄 번호 및 일치하는 문자열이 표시됩니다. 버전 20.4 이상에서 지원됩니다. |
| FLAG\_FIND\_TRUNCATE | 파일 이름, 줄 번호 및 일치하는 줄이 표시됩니다. 긴 줄은 잘립니다. 버전 25.4 이상에서 지원됩니다. |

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

## 버전

EmEditor Professional 버전 4.02 이상에서 지원됩니다.
