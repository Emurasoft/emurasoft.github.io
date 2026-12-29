# Editor\_SetClipPos

클립보드 기록에서의 현재 위치를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_SetClipPos( HWND hwnd, int iPos );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iPos`

클립보드 기록에서의 새 위치를 지정합니다.

## 반환 값

반환 값은 클립보드 기록에서의 새 위치입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 예시

다음 예시는 클립보드 기록의 두 번째 항목을 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( Editor_SetClipPos( hwndView, 1 ) == 1 ){   // 첫 번째 항목은 0
		Editor_ExecCommand( hwndView, EEID_PASTE_HISTORY );
	}
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
