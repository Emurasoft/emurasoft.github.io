# Editor\_QueryString

지정한 명령과 연결된 문자열을 조회합니다. 이 인라인 함수를 사용하거나 [EE\_QUERY\_STRING](../message/ee_query_string) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_QueryString( HWND hwnd, UINT nCmdID, LPWSTR psz, BOOL bShortTitle = FALSE );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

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

`bShortTitle`

특정 명령에서 문자열의 짧은 버전이 필요한지 여부를 지정합니다.

`psz`

문자열을 받을 버퍼를 지정합니다. 버퍼는 MAX\_PATH 문자 이상이어야 합니다.

## 반환 값

명령 ID가 유효하면 반환 값은 0이 아닌 값입니다. 그렇지 않으면 반환 값은 0입니다.

## 예시

다음 예시는 마지막으로 연 파일을 표시합니다. `EEID_FILE_MRU_FILE1`은 최근 문서 목록의 첫 번째 명령입니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	if( Editor_QueryString( hwndView, EEID_FILE_MRU_FILE1, szPath ) && szPath[0] ){
		MessageBoxW( hwndView, szPath, L"My Plug-in", MB_OK );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
