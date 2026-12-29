# Editor\_ReplaceInFiles

지정한 위치의 여러 파일에서 유니코드 문자열을 바꿉니다. 이 인라인 함수를 사용하거나 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_ReplaceInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

이 인라인 함수는 plugin.h를 포함하기 전에 `EE_STRICT`를 정의한 경우에만 사용할 수 있습니다.

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGrepInfo`

[GREP\_INFO\_EX 구조체](../structure/grep_info_ex)에 대한 포인터를 지정합니다.

## 반환 값

사용자가 중단하면 FALSE를 반환하고, 그렇지 않으면 TRUE를 반환합니다.

## 예시

다음 예시는 폴더의 `*.txt` 파일에서 `2025`를 `2026`으로 바꿉니다. 원래 파일은 백업 폴더에 복사되며, 백업 폴더가 미리 있어야 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	gi.pszFind = L"2025";
	gi.pszReplace = L"2026";
	gi.pszPath = L"C:\\Projects\\*.txt";
	gi.pszBackupPath = L"C:\\Projects\\Backup";
	if( Editor_ReplaceInFiles( hwndView, &gi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", gi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 15.7 이상에서 지원됩니다.
