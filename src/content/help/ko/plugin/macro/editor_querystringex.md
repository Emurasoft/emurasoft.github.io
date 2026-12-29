# Editor\_QueryStringEx

지정한 명령과 연결된 문자열을 조회합니다. 이 인라인 함수는 MAX\_PATH 문자를 넘는 긴 파일 경로를 지원합니다. 이 인라인 함수를 사용하거나 [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_QueryStringEx( HWND hwnd, UINT nCmdID, LPWSTR pBuf, UINT cchBuf, UINT nFlags );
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

`pBuf`

문자열을 받을 버퍼를 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 MAX\_PATH 문자 이상이어야 합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | 문자열의 긴 버전이 필요함을 지정합니다. |
| QUERY\_STRING\_SHORT\_TITLE | 문자열의 짧은 버전이 필요함을 지정합니다. |

## 반환 값

성공하면 반환 값은 S\_OK입니다. 그렇지 않으면 반환 값은 음수 값입니다.

## 예시

다음 예시는 **플러그 인** 메뉴에 있는 플러그 인의 이름을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nCount = (int)Editor_Info( hwndView, EI_GET_CMD_LIST_SIZE, EEID_PLUG_IN1 );
	for( int i = 0; i < nCount; i++ ){
		WCHAR szName[MAX_PATH] = { 0 };
		if( SUCCEEDED( Editor_QueryStringEx( hwndView, EEID_PLUG_IN1 + i, szName, _countof( szName ), QUERY_STRING_SHORT_TITLE ) ) ){
			str += szName;
			str += L"\n";
		}
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 20.6 이상에서 지원됩니다.
