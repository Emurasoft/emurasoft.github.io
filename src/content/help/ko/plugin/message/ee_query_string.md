# EE\_QUERY\_STRING

지정한 명령과 연결된 문자열을 조회합니다. 이 메시지를 명시적으로 보내거나 [Editor\_QueryString](../macro/editor_querystring) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_QUERY_STRING
wParam = (WPARAM) MAKEWPARAM( nCmdID, bShortTitle );
lParam = (LPARAM) (LPWSTR) psz;
```

## 매개 변수

`nCmdID`

가져올 문자열의 명령 ID를 지정합니다. 다음 명령을 사용할 수 있습니다. 자세한 내용은 [**명령 참조**](../../cmd/index)를 참조하십시오.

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

외부 도구, 최근에 닫은 파일, 고정된 파일과 폴더, 즐겨찾기, 마커, 클립보드 기록 등 다른 명령 목록도 문자열을 반환합니다.

`bShortTitle`

특정 명령에서 문자열의 짧은 버전이 필요한지 여부를 지정합니다.

`psz`

문자열을 받을 버퍼를 지정합니다. 버퍼의 크기는 MAX\_PATH 문자 이상이어야 합니다.

## 반환 값

명령 ID가 유효하면 반환 값은 0이 아닌 값입니다. 그렇지 않으면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
