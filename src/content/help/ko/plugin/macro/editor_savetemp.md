# Editor\_SaveTemp

임시 텍스트가 수정되었으면 저장합니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nEditID`

저장할 임시 텍스트의 ID를 지정합니다.

## 반환 값

임시 텍스트가 있으면 반환 값은 임시 텍스트의 ID(`nEditID`)입니다. 그렇지 않으면 반환 값은 0입니다.

## 예시

다음 예시는 텍스트를 새 탭에서 열고, 플러그 인을 다시 실행하면 저장합니다. 텍스트가 수정되었으면 EmEditor가 텍스트와 함께 `EVENT_TEMP_SAVING`을 보냅니다.

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID != 0 && Editor_SaveTemp( hwndView, s_nTempID ) != 0 )  return;
	s_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == s_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			MessageBoxW( hwndView, pInfo->pszTempText, L"My Plug-in", MB_OK );
		}
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
