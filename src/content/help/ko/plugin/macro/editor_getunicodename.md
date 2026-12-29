# Editor\_GetUnicodeName

지정한 문자 또는 문자열의 유니코드 이름을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetUnicodeName( HWND hwnd, LPWSTR pBuf, int cchBuf, LPCWSTR pstrSrc, int cchSrc );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pBuf`

유니코드 이름을 받을 버퍼에 대한 포인터를 지정합니다.

`cchBuf`

종료 NULL을 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`pstrSrc`

원본 문자 또는 문자열을 지정합니다.

`cchSrc`

`pstrSrc`에 지정한 문자의 수를 지정합니다. -1을 지정하면 `pstrSrc`는 null로 끝나야 하며, 그 길이가 사용됩니다.

## 반환 값

`cchBuf`가 0이면 반환 값은 종료 NULL을 포함하여 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. `cchBuf`가 0이 아니면 반환 값은 종료 NULL을 제외하고 버퍼에 복사된 문자 수입니다. `pstrSrc`가 NULL이면 반환 값은 0입니다.

## 예시

다음 예시는 선택한 문자의 유니코드 이름을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	WCHAR szName[1024] = { 0 };
	Editor_GetUnicodeName( hwndView, szName, _countof( szName ), buf.data(), -1 );
	MessageBoxW( hwndView, szName, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 19.1 이상에서 지원됩니다.
