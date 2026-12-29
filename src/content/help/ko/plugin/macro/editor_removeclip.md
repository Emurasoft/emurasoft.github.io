# Editor\_RemoveClip

클립보드 기록의 지정한 위치에 있는 텍스트를 제거합니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iPos`

클립보드 기록에서의 위치를 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다. `iPos`가 0이면 클립보드의 내용도 클립보드 기록의 첫 번째 항목으로 바뀝니다. 이를 방지하려면 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP을 조합하십시오.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 기록에서 항목을 제거합니다. |
| SEL\_TYPE\_LINE | 항목이 텍스트 줄이면 일반 텍스트로 변경합니다. 항목은 제거되지 않습니다. |
| SEL\_TYPE\_BOX | 항목이 텍스트의 세로 선택 영역이면 일반 텍스트로 변경합니다. 항목은 제거되지 않습니다. |

## 반환 값

반환 값은 텍스트가 제거된 클립보드 기록에서의 위치입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 예시

다음 예시는 클립보드 기록의 모든 항목을 삭제합니다. 클립보드 자체는 변경되지 않습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	while( Editor_RemoveClip( hwndView, 0, SEL_TYPE_CHAR | CI_FLAG_NO_UPDATE_REAL_CLIP ) != (UINT)-1 ){
	}
	Editor_SetStatusW( hwndView, L"The Clipboard history is empty." );
}
```

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
