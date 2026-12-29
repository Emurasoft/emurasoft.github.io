# Editor\_Filter

지정한 문자열과 설정으로 문서를 필터링합니다. 이 인라인 함수를 사용하거나 [EE\_FILTER](../message/ee_filter) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_Filter( HWND hwnd, LPCWSTR szFilter, int iColumn, UINT64 nFlags,
INT_PTR xBegin, INT_PTR xEnd, int nVisibleLinesAbove = -1, int nVisibleLinesBelow = -1 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szFilter`

검색할 문자열을 지정합니다.

`iColumn`

검색할 텍스트의 0부터 시작하는 열 인덱스를 지정합니다. 줄 전체를 검색하려면 -1을, 텍스트의 시작과 끝을 문자 단위로 `xBegin`과 `xEnd`에 지정하려면 -2를 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 책갈피가 설정된 줄만 일치합니다. 이 플래그는 FLAG\_FIND\_UNBOOKMARKED\_ONLY와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_CONTINUE | 다음에 호출되는 EE\_FILTER 메시지가 필터를 지우지 않도록 지정합니다. 이 메시지가 호출된 직후에는 이 필터가 적용되지 않습니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. FLAG\_FIND\_KEEP\_PREVIOUS 플래그와 비슷하지만, 메시지가 호출될 때마다 실제 필터가 적용되지 않으므로 필터 수준이 여러 개인 경우 이 방법이 더 빠르게 작동합니다. |
| FLAG\_FIND\_CR\_LF | 개행 문자가 CR과 LF인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_CR\_ONLY | 개행 문자가 CR만인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_FUZZY | 유사 일치를 사용합니다. 버전 22.0 이상에서 지원됩니다. |
| FLAG\_FIND\_KEEP\_PREVIOUS | EE\_FILTER 메시지가 새 필터를 적용하기 전에 기존 필터를 지우지 않도록 지정합니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. |
| FLAG\_FIND\_LOGICAL\_OR | 필터 수준이 여러 개인 경우 이전 수준과의 논리합(논리 OR)을 지정합니다. 버전 15.0 이상에서 지원됩니다. |
| FLAG\_FIND\_LF\_ONLY | 개행 문자가 LF만인 줄과 일치합니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_LINK\_FILE | `szFilter`가 개행으로 구분된 여러 검색 문자열을 포함하는 링크된 파일의 경로임을 지정합니다. 줄에 탭 문자가 포함되어 있으면 탭 문자를 포함하지 않는 첫 번째 문자열이 검색 문자열이 됩니다. `szFilter`는 EmEditor 설치 경로로부터의 상대 경로일 수 있습니다. %USERPROFILE% 같은 환경 변수를 포함할 수 있습니다. 버전 21.6 이상에서 지원됩니다. |
| FLAG\_FIND\_MATCH\_NL | 지정한 개행 문자와 일치합니다. 이 플래그는 FLAG\_FIND\_CR\_LF, FLAG\_FIND\_CR\_ONLY, FLAG\_FIND\_LF\_ONLY, FLAG\_FIND\_NL\_OTHERS 중 하나 이상과 함께 지정해야 합니다. |
| FLAG\_FIND\_NEGATIVE | 지정한 문자열과 일치하는 줄을 제외합니다. |
| FLAG\_FIND\_NL\_OTHERS | 개행 문자가 없는 줄과 일치합니다. 이러한 줄에는 파일의 마지막 줄과, 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 FLAG\_FIND\_MATCH\_NL과 함께 지정해야 합니다. |
| FLAG\_FIND\_NUMBER\_RANGE | 번호 범위와 일치합니다. 이 플래그는 FLAG\_FIND\_ESCAPE 또는 FLAG\_FIND\_REG\_EXP와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_REMOVE\_LAST | 마지막으로 추가된 필터 수준을 제거합니다. 버전 14.8 이상에서 지원됩니다. |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 책갈피가 설정되지 않은 줄만 일치합니다. 이 플래그는 FLAG\_FIND\_BOOKMARKED\_ONLY와 함께 지정할 수 없습니다. |
| FLAG\_FIND\_WHOLE\_STRING | 문자열 전체와 일치합니다. |
| FLAG\_FILTER\_BEGIN | 시작 필터를 지정합니다. 이 플래그는 FLAG\_FILTER\_END와 함께 사용할 수 없습니다. 버전 20.1 이상에서 지원됩니다. |
| FLAG\_FILTER\_END | 끝 필터를 지정합니다. 이 플래그는 FLAG\_FILTER\_BEGIN과 함께 사용할 수 없습니다. 버전 20.1 이상에서 지원됩니다. |

`xBegin`

각 줄에서 검색할 텍스트의 첫 번째 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 지정합니다. 줄의 마지막 문자들을 검색하려면 -1을 지정하고, 그 문자 수를 `xEnd`로 지정합니다. 이 매개 변수를 사용하려면 `iColumn`이 -2여야 합니다.

`xEnd`

각 줄에서 검색할 텍스트 바로 뒤에 있는 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 지정합니다. 줄의 나머지 전체를 검색하려면 -1을 지정합니다. 이 매개 변수를 사용하려면 `iColumn`이 -2여야 합니다.

`nVisibleLinesAbove`

일치하는 각 줄의 위에 표시할 줄 수를 0부터 20까지의 값으로 지정합니다. -1을 지정하거나 이 매개 변수를 생략하면 현재 설정은 변경되지 않습니다.

`nVisibleLinesBelow`

일치하는 각 줄의 아래에 표시할 줄 수를 0부터 20까지의 값으로 지정합니다. -1을 지정하거나 이 매개 변수를 생략하면 현재 설정은 변경되지 않습니다.

## 반환 값

반환 값은 필터와 일치하는 줄의 수입니다. 지정한 문자열이 빈 문자열이고 FLAG\_FIND\_BOOKMARKED\_ONLY, FLAG\_FIND\_UNBOOKMARKED\_ONLY, FLAG\_FIND\_MATCH\_NL, FLAG\_FIND\_WHOLE\_STRING 중 어느 것도 지정하지 않은 경우 등 남아 있는 필터가 없으면 반환 값은 -1입니다. 정규식의 구문 오류와 같은 오류가 발생한 경우에도 반환 값은 -1입니다. FLAG\_FIND\_CONTINUE를 지정하면 반환 값은 0입니다.

## 예시

다음 예시는 `error`가 포함된 줄만 표시하고, 플러그 인을 다시 실행하면 모든 줄을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	if( nFilters > 0 ){
		Editor_Filter( hwndView, L"", -1, 0, 0, 0 );   // 필터를 지움
		return;
	}
	const int nLines = Editor_Filter( hwndView, L"error", -1, 0, 0, 0 );
	WCHAR sz[80];
	swprintf_s( sz, L"%d lines", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
