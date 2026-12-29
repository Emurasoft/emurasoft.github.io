# Editor\_GetClip

클립보드 기록의 지정한 위치에 있는 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszBuf`

텍스트를 받을 버퍼를 지정합니다.

`cchBuf`

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다. 0이면 필요한 크기만 반환되며, `pszBuf`는 NULL일 수 있습니다. 버퍼가 클립보드 기록의 항목보다 작으면 텍스트는 복사되지 않습니다.

`iPos`

클립보드 기록에서의 위치를 지정합니다. (UINT)-1을 지정하면 클립보드 기록이 아니라 실제 클립보드 내용을 가져옵니다. 클립보드 기록이 비어 있으면 반환 값은 -1입니다.

`pnFlags`

실제 클립보드 형식이 채워지는 변수에 대한 포인터입니다. 이 포인터는 NULL이면 안 됩니다. 이 변수는 입력으로도 읽히므로 호출하기 전에 초기화하십시오. 0을 지정하거나, 클립보드 기록에 있는 텍스트의 HTML 형식을 가져오려면 CI\_FLAG\_HTML을 지정합니다.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 형식이 일반 텍스트입니다. |
| SEL\_TYPE\_LINE | 클립보드 형식이 텍스트 줄입니다. |
| SEL\_TYPE\_BOX | 클립보드 형식이 텍스트의 세로 선택 영역입니다. |
| SEL\_TYPE\_CELL | 클립보드 형식이 CSV 문서의 셀입니다. |

## 반환 값

반환 값은 종료 NULL을 포함하여 텍스트를 받는 데 필요한 pszBuf 버퍼의 크기(문자 단위)입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 예시

다음 예시는 클립보드 기록의 모든 항목을 **출력** 모음에 씁니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 0; ; i++ ){
		UINT nFlags = 0;
		const UINT nSize = Editor_GetClip( hwndView, NULL, 0, i, &nFlags );   // 항목의 크기
		if( nSize == (UINT)-1 )  break;   // 더 이상 항목이 없음
		std::vector<WCHAR> buf( nSize );
		nFlags = 0;
		Editor_GetClip( hwndView, buf.data(), nSize, i, &nFlags );
		strAll += std::to_wstring( i ) + L": " + buf.data() + L"\r\n";
	}
	Editor_OutputString( hwndView, strAll.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
