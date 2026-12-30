# Editor\_GetLineW

지정한 줄의 유니코드 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINEW](../message/ee_get_linew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pGetLineInfo`

[GET\_LINE\_INFO](../structure/get_line_info) 구조체에 대한 포인터입니다.

`szString`

텍스트를 받을 버퍼에 대한 포인터입니다.

`hDoc`

대상 문서의 핸들을 지정합니다.

`yLine`

가져올 텍스트의 0부터 시작하는 줄 번호를 지정합니다. 줄은 존재해야 합니다.

`pBuf`

텍스트를 받을 버퍼에 대한 포인터입니다.

`cchBuf`

`pBuf` 매개 변수로 지정한 버퍼에 복사할 최대 문자 수를 지정합니다. 0을 지정하면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다.

`flags`

이 매개 변수의 하위 워드는 다음 값의 조합입니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_LOGICAL | `yLine` 매개 변수가 논리 좌표임을 지정합니다. 이 플래그를 지정하지 않으면 표시 좌표입니다. |
| FLAG\_WITH\_CRLF | 줄의 개행 코드를 텍스트에 추가합니다. 버전 26.5.3 이하에서는 FLAG\_LOGICAL을 지정하지 않으면 문서의 마지막 줄에도 CR+LF가 추가됩니다. |

이 매개 변수의 상위 워드는 무시됩니다. 대상 문서는 `hDoc` 매개 변수로 지정합니다.

`byteCrLf`

이 매개 변수는 사용되지 않습니다. 값으로 전달되므로 이 오버로드로는 줄의 개행 문자를 가져올 수 없습니다. 개행 문자를 가져오려면 [GET\_LINE\_INFO](../structure/get_line_info) 구조체를 사용하는 오버로드를 사용하고, 그 `flags` 멤버에 FLAG\_LOGICAL과 FLAG\_GET\_CRLF\_BYTE를 지정하십시오.

## 반환 값

`cchBuf`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. `cchBuf`가 0이 아니면 반환 값은 사용되지 않습니다.

## 예시

다음 예시는 문서의 빈 줄 수를 셉니다. 플러그 인의 줄 번호는 0부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nEmpty = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<WCHAR> buf;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // 버퍼의 크기
		buf.resize( gli.cch + 1 );
		buf[0] = L'\0';
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( buf[0] == L'\0' )  nEmpty++;
	}

	WCHAR sz[80];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
