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

텍스트를 받을 버퍼에 대한 포인터입니다. 버퍼는 전체 텍스트가 들어갈 만큼 커야 합니다. 그렇지 않으면 텍스트가 완전하지 않습니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(워드 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다. 필요한 크기는 실제로 필요한 것보다 클 수 있습니다. 예를 들어 개행이 LF만인 경우입니다. 텍스트의 길이를 가져오려면 [Editor\_GetSelLength](editor_getsellength)를 사용하거나, 텍스트를 가져온 후 `wcslen`을 사용하십시오. 아무것도 선택되지 않은 경우 필요한 크기는 1입니다. 빠른 보기 모드에서 67,108,864개를 넘는 문자가 선택되어 있으면 반환 값은 0입니다.

다중 선택이 있으면 모든 선택 영역의 텍스트가 이어집니다. [**다중 선택을 복사할 때 항상 개행 문자 삽입** 확인란](../../dlg/customize/edit/index)이 선택되어 있으면 각 텍스트의 뒤에 개행이 하나씩 추가됩니다.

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
