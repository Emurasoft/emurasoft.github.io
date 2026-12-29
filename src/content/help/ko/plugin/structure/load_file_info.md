# LOAD\_FILE\_INFO\_EX

[Editor\_LoadFileA](../macro/editor_loadfilea) 및 [Editor\_LoadFileW](../macro/editor_loadfilew) 인라인 함수( [EE\_LOAD\_FILEA](../message/ee_load_filea) 및 [EE\_LOAD\_FILEW](../message/ee_load_filew) 메시지)와 [Editor\_InsertFileA](../macro/editor_insertfilea) 및 [Editor\_InsertFileW](../macro/editor_insertfilew) 인라인 함수( [EE\_INSERT\_FILEA](../message/ee_insert_filea) 및 [EE\_INSERT\_FILEW](../message/ee_insert_filew) 메시지)에서 사용됩니다.

```cpp
typedef struct _LOAD_FILE_INFO_EX {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
} LOAD_FILE_INFO_EX;
```

[EE\_LOAD\_FILEA](../message/ee_load_filea) 및 [EE\_LOAD\_FILEW](../message/ee_load_filew) 메시지는 초기 커서 위치를 추가한 LOAD\_FILE\_INFO\_EX\_V2 구조체도 받습니다.

```cpp
typedef struct _LOAD_FILE_INFO_EX_V2 {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
	INT_PTR xCursor;
	INT_PTR yCursor;
} LOAD_FILE_INFO_EX_V2;
```

## 필드

`cbSize`

sizeof(LOAD\_FILE\_INFO\_EX)여야 하며, `xCursor` 및 `yCursor` 필드를 사용하려면 sizeof(LOAD\_FILE\_INFO\_EX\_V2)여야 합니다.

`nCP`

파일을 열 때 사용할 코드 페이지를 지정합니다.

| 값 | 의미 |
| --- | --- |
| CODEPAGE\_CONFIG | 열린 파일과 연결된 구성에 지정된 파일 인코딩을 사용합니다. |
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

`bDetectUnicode`

TRUE이면 유니코드를 감지합니다.

`bDetectAll`

TRUE이면 모든 코드 페이지를 감지합니다.

`bDetectCharset`

TRUE이면 HTML/XML 문자 집합을 감지합니다.

`bDetectUTF8`

TRUE이면 UTF-8을 감지합니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| LFI\_ALLOW\_ASYNC\_OPEN | 파일을 비동기적으로 열 수 있도록 합니다. |
| LFI\_ALLOW\_NEW\_WINDOW | 파일을 새 탭 또는 새 창에서 엽니다. 이 플래그를 지정하지 않으면 파일이 활성 문서를 대체하며, 활성 문서가 수정되었으면 EmEditor가 저장할지 묻습니다. |
| LFI\_USE\_DISK\_MODE | 파일을 열 때 디스크 기반 모드를 사용합니다. 버전 17.8 이상에서 지원됩니다. 버전 22.5 이하의 `plugin.h`에서는 이름이 LFI\_USE\_TEMP\_FILE입니다. |
| LFI\_DONT\_USE\_DISK\_MODE | 파일을 열 때 디스크 기반 모드를 사용하지 않습니다. LFI\_USE\_DISK\_MODE와 LFI\_DONT\_USE\_DISK\_MODE 중 어느 것도 지정하지 않으면 EmEditor는 열려는 파일의 크기에 따라 디스크 기반 모드 사용 여부를 자동으로 선택합니다. 버전 17.8 이상에서 지원됩니다. 버전 22.5 이하의 `plugin.h`에서는 이름이 LFI\_DONT\_USE\_TEMP\_FILE입니다. |
| LFI\_DONT\_ADD\_RECENT | 최근 파일 목록에 파일 경로를 추가하지 않습니다. 버전 21.7 이상에서 지원됩니다. |

`xCursor`

LOAD\_FILE\_INFO\_EX\_V2 전용입니다. 파일을 연 후 커서를 놓을 0부터 시작하는 열을 논리 좌표로 지정합니다. 기본 커서 위치를 유지하려면 `xCursor`와 `yCursor`에 모두 INT\_MIN을 지정하십시오.

`yCursor`

LOAD\_FILE\_INFO\_EX\_V2 전용입니다. 파일을 연 후 커서를 놓을 0부터 시작하는 줄을 논리 좌표로 지정합니다.
