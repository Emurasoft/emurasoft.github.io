# Editor\_InsertClip

클립보드 기록의 지정한 위치에 텍스트를 삽입합니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszText`

삽입할 텍스트를 지정합니다.

`iPos`

클립보드 기록에서 텍스트를 삽입할 위치를 지정합니다. 위치가 존재하지 않으면 텍스트는 끝에 추가됩니다.

`nFlags`

삽입할 텍스트의 형식을 지정합니다. `iPos`가 0이면 클립보드의 내용도 클립보드 기록의 첫 번째 항목으로 바뀝니다. 이를 방지하려면 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP을 조합하십시오.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 형식이 일반 텍스트입니다. |
| SEL\_TYPE\_LINE | 클립보드 형식이 텍스트 줄입니다. |
| SEL\_TYPE\_BOX | 클립보드 형식이 텍스트의 세로 선택 영역입니다. |
| SEL\_TYPE\_CELL | 클립보드 형식이 CSV 문서의 셀입니다. |

## 반환 값

반환 값은 새 텍스트가 삽입된 클립보드 기록에서의 위치입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 예시

다음 예시는 선택한 텍스트를 클립보드 기록의 끝에 추가합니다. 클립보드 자체는 변경되지 않습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const UINT iPos = Editor_InsertClip( hwndView, buf.data(), (UINT)-1, SEL_TYPE_CHAR );   // -1: 마지막 항목의 뒤

	WCHAR sz[80];
	swprintf_s( sz, L"Added as entry %u.", iPos );
	Editor_SetStatusW( hwndView, sz );
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
