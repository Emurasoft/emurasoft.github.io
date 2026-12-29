# Editor\_GetOutputString

출력 모음의 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`cchBuf`

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`pBuf`

텍스트를 받을 버퍼에 대한 포인터를 지정합니다.

## 반환 값

`cchBuf`가 0이거나 `pBuf`가 NULL이면 반환 값은 텍스트를 받는 데 필요한 버퍼의 크기(종료 NULL 문자를 포함한 문자 수)입니다. 그렇지 않으면 반환 값은 복사된 문자 수(종료 NULL 문자 포함)입니다. 출력 모음이 만들어지지 않았으면 반환 값은 0입니다.

## 예시

다음 예시는 출력 모음의 텍스트를 문서에 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT cch = Editor_GetOutputString( hwndView, 0, NULL );
	if( cch <= 1 )  return;   // 출력 모음이 비어 있거나 아직 열린 적이 없음
	std::vector<WCHAR> buf( cch );
	Editor_GetOutputString( hwndView, cch, buf.data() );
	Editor_InsertW( hwndView, buf.data() );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
