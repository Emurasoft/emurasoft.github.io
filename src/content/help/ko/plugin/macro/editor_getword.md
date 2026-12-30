# Editor\_GetWord

커서 위치의 단어를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_WORD](../message/ee_get_word) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 문자 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(종료 NULL 문자를 포함한 문자 단위)입니다. `nBufferSize`가 이 크기보다 작으면 버퍼는 단어 전체를 받지 못하며, 비어 있을 수 있습니다. 버전 26.5.3 이하에서는 빠른 보기 모드에서 텍스트가 선택되어 있으면 단어 대신 선택한 텍스트를 가져옵니다.

## 예시

다음 예시는 커서 위치의 단어를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetWord( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 단어가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetWord( hwndView, nSize, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 10.00 이상에서 지원됩니다.
