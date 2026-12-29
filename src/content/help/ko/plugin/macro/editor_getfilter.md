# Editor\_GetFilter

현재 문서의 필터 문자열과 설정을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_FILTER](../message/ee_get_filter) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iFilter`

가져올 필터 수준의 0부터 시작하는 인덱스를 지정합니다. -1을 지정하면 함수는 필터의 개수를 반환하며, 다른 매개 변수는 사용되지 않습니다. 0 이상을 지정하는 경우 다른 매개 변수의 포인터는 NULL일 수 없습니다.

`pszFilter`

필터 문자열을 받을 버퍼를 지정합니다.

`cchFilter`

필터 문자열을 받을 버퍼의 크기를 문자 단위로 지정합니다. 버퍼는 문자열 전체와 종료 null 문자가 들어갈 만큼 커야 합니다. 문자열은 잘리지 않습니다.

`piColumn`

필터가 적용되는 텍스트의 0부터 시작하는 열 인덱스를 받을 정수에 대한 포인터를 지정합니다. 필터에서 줄 전체를 검색하는 경우 이 인덱스는 -1이 되고, 범위가 `pxBegin`과 `pxEnd`로 지정된 경우 -2가 됩니다.

`pnFlags`

플래그를 받을 64비트 정수에 대한 포인터를 지정합니다. 가져온 플래그는 다음 값의 조합일 수 있습니다. 다른 비트도 설정되어 있을 수 있습니다. 값을 확인하려면 & 연산자를 사용하십시오.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 책갈피가 설정된 줄만 일치합니다. 이 플래그는 FLAG\_FIND\_UNBOOKMARKED\_ONLY와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_CR\_LF | 개행 문자가 CR과 LF인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_CR\_ONLY | 개행 문자가 CR만인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_FUZZY | 유사 일치를 사용합니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_LOGICAL\_OR | 필터 수준이 여러 개인 경우 이전 수준과의 논리합(논리 OR)을 지정합니다. |
| FLAG\_FIND\_LF\_ONLY | 개행 문자가 LF만인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_LINK\_FILE | `pszFilter`가 개행으로 구분된 여러 검색 문자열을 포함하는 링크된 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 됩니다. `pszFilter`는 EmEditor 설치 경로로부터의 상대 경로일 수 있습니다. %USERPROFILE% 같은 환경 변수를 포함할 수 있습니다. 버전 21.6 이상에서 지원됩니다. |
| FLAG\_FIND\_MATCH\_NL | 지정한 개행 문자와 일치합니다. 이 플래그는 FLAG\_FIND\_CR\_LF, FLAG\_FIND\_CR\_ONLY, FLAG\_FIND\_LF\_ONLY, FLAG\_FIND\_NL\_OTHERS 중 하나 이상과 함께 지정해야 합니다. |
| FLAG\_FIND\_NEGATIVE | 지정한 문자열과 일치하는 줄을 제외합니다. |
| FLAG\_FIND\_NL\_OTHERS | 개행 문자가 없는 줄과 일치합니다. 이러한 줄에는 파일의 마지막 줄과, 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_NUMBER\_RANGE | 번호 범위와 일치합니다. 이 플래그는 FLAG\_FIND\_ESCAPE 또는 FLAG\_FIND\_REG\_EXP와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 책갈피가 설정되지 않은 줄만 일치합니다. 이 플래그는 FLAG\_FIND\_BOOKMARKED\_ONLY와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_WHOLE\_STRING | 전체 문자열과 일치합니다. |
| FLAG\_FILTER\_BEGIN | 시작 필터를 지정합니다. 이 플래그는 FLAG\_FILTER\_END와 함께 사용할 수 없습니다. 버전 20.1 이상에서 지원됩니다. |
| FLAG\_FILTER\_END | 끝 필터를 지정합니다. 이 플래그는 FLAG\_FILTER\_BEGIN과 함께 사용할 수 없습니다. 버전 20.1 이상에서 지원됩니다. |

`pxBegin`

각 줄에서 검색할 텍스트의 첫 번째 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 받을 정수에 대한 포인터를 지정합니다. 줄의 마지막 문자들을 검색하는 경우 이 값은 -1이며, 그 문자 수는 `pxEnd`로 가져옵니다.

`pxEnd`

각 줄에서 검색할 텍스트 바로 뒤에 있는 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 받을 정수에 대한 포인터를 지정합니다. 줄의 나머지 전체를 검색하는 경우 이 값은 -1입니다.

## 반환 값

iFilter가 0 이상이고 메시지가 성공하면 반환 값은 TRUE입니다. iFilter가 -1이면 반환 값은 필터의 개수입니다. 이 개수에는 적용되지 않은 필터도 포함됩니다. 예를 들어 필터를 중단한 후 문자열이 필터 도구 모음에 남아 있는 필터입니다. 필터 도구 모음이 만들어지지 않았으면 반환 값은 0입니다.

## 예시

다음 예시는 현재 필터의 문자열을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Filter:\n";
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	for( int i = 0; i < nFilters; i++ ){
		WCHAR sz[1024] = { 0 };
		int iColumn = -1;
		DWORD64 nFlags = 0;
		INT_PTR xBegin = 0, xEnd = 0;
		Editor_GetFilter( hwndView, i, sz, _countof( sz ), &iColumn, &nFlags, &xBegin, &xEnd );
		str += sz;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
