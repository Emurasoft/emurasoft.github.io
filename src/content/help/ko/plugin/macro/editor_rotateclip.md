# Editor\_RotateClip

클립보드 기록의 항목을 순환합니다. 클립보드의 내용은 새로운 첫 번째 항목으로 바뀝니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

버전 26.5.3 이하에서는 이 함수를 사용하지 마십시오. 이동하는 항목의 텍스트가 손상되고 EmEditor가 예기치 않게 종료될 수 있습니다. 대신 아래 예시처럼 CI\_MOVE\_CLIP을 지정하여 [EE\_CLIP\_HISTORY](../message/ee_clip_history)를 보내십시오.

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDirection`

순환 방향을 지정합니다. 양수이면 첫 번째(가장 최근) 항목이 클립보드 기록의 끝으로 이동합니다. 음수이면 마지막 항목이 맨 앞으로 이동합니다. 0이면 클립보드 기록은 변경되지 않습니다.

## 반환 값

성공하면 반환 값은 1입니다. 클립보드 기록이 비어 있거나 `iDirection`이 0이면 반환 값은 -1입니다.

## 예시

다음 예시는 클립보드 기록의 첫 번째 항목을 삽입하고, CI\_MOVE\_CLIP을 사용하여 그 항목을 끝으로 이동합니다. 플러그 인을 다시 실행하면 다음 항목을 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, 0, &nFlags );
	if( nSize == (UINT)-1 )  return;   // 기록이 비어 있음
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, 0, &nFlags );
	Editor_InsertW( hwndView, ( std::wstring( buf.data() ) + L"\n" ).c_str(), true );

	UINT nCount = 1;   // 항목의 수
	while( Editor_GetClip( hwndView, NULL, 0, nCount, &nFlags ) != (UINT)-1 )  nCount++;
	CLIP_INFO ci = { 0 };
	ci.cbSize = sizeof( ci );
	ci.nAction = CI_MOVE_CLIP;
	ci.iPos = 0;   // 첫 번째 위치에서
	ci.nFlags = nCount - 1;   // 마지막 위치로
	SendMessage( hwndView, EE_CLIP_HISTORY, 0, (LPARAM)&ci );
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
