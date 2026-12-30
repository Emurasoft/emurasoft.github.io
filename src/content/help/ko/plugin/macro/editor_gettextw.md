# Editor\_GetTextW

문서의 텍스트를 가져옵니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 텍스트는 그 길이로 잘립니다. 빠른 보기 모드에서는 이러한 문서의 텍스트를 가져오지 않으며, 반환 값은 0입니다. 이 인라인 함수를 사용하거나 [EE\_GET\_TEXTW](../message/ee_get_textw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

종료 null 문자의 공간을 포함한 버퍼의 용량(`WCHAR` 요소 단위)입니다.

`szBuffer`

문서의 텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 종료 null 문자를 포함하여 필요한 버퍼 크기를 `WCHAR` 요소 단위로 반환합니다. 문서에 `0x7fffffff`개를 넘는 UTF-16 코드 단위가 있으면 반환 값은 `0x80000000`입니다(빠른 보기 모드에서는 0).

`nBufferSize`가 0이 아니면 버퍼에 복사된 `WCHAR` 요소의 수를 반환합니다. 이 수에는 종료 null 문자가 포함되지만, 빠른 보기에서는 포함되지 않습니다. 복사된 텍스트는 항상 null 문자로 끝나므로 길이를 구하려면 `wcslen()`을 사용하십시오. 버퍼가 너무 작으면 텍스트가 잘립니다. 버전 26.5.3 이하에서는 이 경우 빠른 보기 모드를 제외하고 반환 값이 0이며 텍스트가 완전하지 않습니다.

오류가 발생하거나, 문서를 열거나 저장하는 중이거나, CSV 유효성 검사가 실행 중이면 0을 반환합니다.

## 예시

다음 예시는 문서의 텍스트를 가져와서 문자 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 먼저 버퍼의 크기를 가져옵니다. 종료 null 문자가 포함됩니다.
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	if( nSize == 0 )  return;
	std::vector<WCHAR> buf( nSize );
	if( Editor_GetTextW( hwndView, nSize, buf.data() ) == 0 )  return;

	WCHAR sz[80];
	swprintf_s( sz, L"The document has %Iu characters, including newlines.", wcslen( buf.data() ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 26.2.7 이상에서 지원됩니다.
