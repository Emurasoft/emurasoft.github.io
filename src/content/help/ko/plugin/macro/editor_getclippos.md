# Editor\_GetClipPos

클립보드 기록에서의 현재 위치를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetClipPos( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

반환 값은 클립보드 기록에서의 현재 위치입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 예시

다음 예시는 **클립보드 링 순환** 명령이 다음에 삽입할 항목의 위치를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Position: %d", Editor_GetClipPos( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
