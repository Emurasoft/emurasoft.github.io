# Editor\_EnumHighlight

강조 표시할 문자열을 열거합니다. 이 인라인 함수를 사용하거나 [EE\_ENUM\_HIGHLIGHT](../message/ee_enum_highlight) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
size_t Editor_EnumHighlight( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 강조 표시할 문자열 목록의 끝에 null 문자 두 개가 추가된다는 점에 유의하십시오. 0을 지정하면 이 메시지는 강조 표시할 문자열 목록을 가져오는 데 필요한 크기를 반환합니다.

`pBuf`

강조 표시할 문자열 목록을 받을 버퍼에 대한 포인터를 지정합니다. 이 버퍼에는 각각 null 문자로 구분된 강조 표시할 문자열의 목록이 저장됩니다. 목록의 끝에는 null 문자 두 개가 추가됩니다. `cchBuf`가 0이면 `pBuf`는 NULL일 수 있습니다.

각 문자열의 첫 번째 문자는 색과 다음 값의 조합을 나타냅니다.

| 값 | 의미 |
| --- | --- |
| 0부터 9까지 | 색. 마스크에는 HIGHLIGHT\_COLOR\_MASK를 사용합니다. |
| HIGHLIGHT\_WORD | 단어 단위로만 일치. |
| HIGHLIGHT\_RIGHT\_SIDE | 오른쪽을 강조 표시. |
| HIGHLIGHT\_INSIDE\_TAG | 태그 안에서만. |
| HIGHLIGHT\_REG\_EXP | 정규식. |
| HIGHLIGHT\_CASE | 대/소문자 구분. |
| HIGHLIGHT\_RIGHT\_ALL | 오른쪽 전체를 강조 표시. |

이 문자는 0일 수도 있으므로 빈 문자열이 항상 목록의 끝은 아닙니다. 반환된 크기까지 읽으십시오.

## 반환 값

반환 값은 강조 표시할 문자열 목록을 가져오는 데 필요한 크기입니다.

## 예시

다음 예시는 구성에서 강조 표시하는 문자열을 출력 모음에 씁니다. 각 문자열의 첫 번째 문자에는 색과 옵션이 들어 있습니다. 이 문자는 0일 수 있으므로 루프는 빈 문자열이 아니라 버퍼의 끝에서 끝납니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumHighlight( hwndView, NULL, 0 );
	if( cch <= 1 )  return;   // 강조 표시할 문자열이 없음
	std::vector<WCHAR> buf( cch );
	Editor_EnumHighlight( hwndView, buf.data(), (UINT)cch );

	std::wstring str;
	LPCWSTR p = buf.data();
	LPCWSTR pEnd = p + cch - 1;
	while( p < pEnd ){
		WCHAR szColor[20];
		swprintf_s( szColor, L"Color %d: ", ( *p++ & HIGHLIGHT_COLOR_MASK ) + 1 );
		str += szColor;
		str += p;
		str += L"\r\n";
		p += wcslen( p ) + 1;
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 7.00 이상에서 지원됩니다.
