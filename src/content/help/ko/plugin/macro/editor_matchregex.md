# Editor\_MatchRegex

문자열이 지정한 정규식과 일치하는지 확인합니다. 이 인라인 함수를 사용하거나 [EE\_MATCH\_REGEX](../message/ee_match_regex) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pMatchRegexInfo`

[MATCH\_REGEX\_INFO\_EX 구조체](../structure/match_regex_info_ex) 또는 [MATCH\_REGEX\_INFO 구조체](../structure/match_regex_info)에 대한 포인터입니다.

## 반환 값

문자열 전체가 지정한 정규식과 일치하면 반환 값은 TRUE입니다. 문자열의 일부만 일치하거나 문자열이 일치하지 않으면 반환 값은 FALSE입니다. 정규식에 구문 오류가 있거나 다른 심각한 오류가 발생하면 반환 값은 음수입니다.

## 예시

다음 예시는 현재 줄이 `2026-12-28`과 같은 날짜인지 확인합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );

	MATCH_REGEX_INFO_EX mri = { 0 };
	mri.cbSize = sizeof( mri );
	mri.nFlags = FLAG_FIND_CASE;
	mri.pszRegex = L"^\\d{4}-\\d{2}-\\d{2}$";
	mri.pszText = buf.data();
	const int nResult = Editor_MatchRegex( hwndView, &mri );
	MessageBoxW( hwndView, nResult > 0 ? L"This is a date." : L"This is not a date.", L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 6.00 이상에서 지원됩니다.
