# 메시지와 결과 표시 (튜토리얼)

메시지 상자는 사용자의 작업을 중단시킵니다. 대부분의 메시지에는 더 알맞은 위치가 있습니다. {{win}}

## 상태 표시줄

다음 예시는 상태 표시줄에 경고를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

## 출력 모음

여러 줄로 된 결과에는 출력 모음을 사용하십시오.

다음 예시는 출력 모음에 한 줄을 쓰고 출력 모음을 엽니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

출력 모음의 줄이 `C:\folder\file.txt(12): text` 형식이면 사용자가 두 번 클릭하여 해당 줄로 이동할 수 있습니다.

## 도구 설명

다음 예시는 커서 위치에 도구 설명을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

## 새 문서

긴 결과는 새 문서로 여십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strResult = L"Name,Count\nApple,3\n";
	Editor_EditTemp( hwndView, strResult.c_str(), L"Result", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

## 참조

- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [사용자 지정 모음 (튜토리얼)](custom_bar)
- [다른 프로그램 실행 (튜토리얼)](external_program)
- [클립보드와 클립보드 기록 (튜토리얼)](clipboard)
