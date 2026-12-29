# Editor\_GetSelTextW

선택한 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 워드 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(워드 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다.

## 예시

다음 예시는 선택한 텍스트를 앞뒤의 공백과 탭을 뺀 문자열로 바꿉니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	StrTrimW( buf.data(), L" \t" );
	Editor_InsertW( hwndView, buf.data() );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
