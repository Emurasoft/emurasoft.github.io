# QUERY\_STRING\_INFO

[EE\_QUERY\_STRING\_EX 메시지](../message/ee_query_string_ex)에서 사용됩니다.

```cpp
typedef struct _QUERY_STRING_INFO {
	UINT cbSize;
	UINT nCmdID;
	UINT nFlags;
	UINT cchBuf;
	LPWSTR pBuf;
} QUERY_STRING_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. 이 멤버를 sizeof( QUERY\_STRING\_INFO )로 설정하십시오.

`nCmdID`

가져올 문자열의 명령 ID를 지정합니다. 다음 명령을 사용할 수 있습니다. 외부 도구, 최근에 닫은 파일, 고정된 파일과 폴더, 즐겨찾기, 마커, 클립보드 기록 등 다른 명령 목록도 문자열을 반환합니다. 자세한 내용은 [**명령 참조**](../../cmd/index)를 참조하십시오.

| nID | 명령 이름 | 반환 값 |
| --- | --- | --- |
| 4609 ~ 4609 + 63 | [**최근 문서 목록**](../../cmd/file/file_mru_file1) | 파일 경로와 이름 |
| 4864 ~ 4864 + 63 | [**최근 삽입 파일 목록**](../../cmd/insert/file_mru_insert1) | 파일 경로와 이름 |
| 4992 ~ 4992 + 63 | [**최근 폴더 목록**](../../cmd/file/file_mru_folder1) | 파일 경로와 이름 |
| 5376 ~ 5376 + 255 | **[문서 목록 명령](../../cmd/window/window_menu)** | 창 제목 |
| 5632 ~ 5632 + 255 | **[플러그 인 목록 명령](../../cmd/tools/plug_in1)** | 플러그 인 파일 이름 |
| 6656 ~ 6656 + 255 | [**다시 로드할 인코딩 목록 명령**](../../cmd/file/file_reload_defined) | 인코딩 이름 |
| 7680 ~ 7680 + 255 | [**저장할 인코딩 목록**](../../cmd/file/file_save_defined) | 인코딩 이름 |
| 9216 ~ 9216 + 1023 | **[매크로 목록 명령](../../cmd/macros/macro1)** | 매크로 경로와 이름 |

표에는 긴 버전이 나와 있습니다. 짧은 버전은 플러그 인의 이름, 매크로의 제목 또는 경로를 제외한 파일 이름입니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | 문자열의 긴 버전이 필요함을 지정합니다. |
| QUERY\_STRING\_SHORT\_TITLE | 문자열의 짧은 버전이 필요함을 지정합니다. |

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 MAX\_PATH 문자 이상이어야 합니다.

`pBuf`

문자열을 받을 버퍼를 지정합니다.

## 버전

버전 20.6 이상에서 지원됩니다.
