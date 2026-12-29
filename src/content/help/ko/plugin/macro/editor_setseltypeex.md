# Editor\_SetSelTypeEx

선택 상태의 유형을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SEL\_TYPE 메시지](../message/ee_set_sel_type)를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetSelTypeEx( HWND hwnd, BOOL bNeedAlways, UINT nSelType );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bNeedAlways`

이 매개 변수가 TRUE이면 아무것도 선택되지 않은 경우에도 선택 상태의 유형을 설정할 수 있습니다. 이 매개 변수가 FALSE이면 SEL\_TYPE\_NONE은 선택을 취소합니다.

`nSelType`

다음 값의 조합을 지정할 수 있습니다. 단, SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합할 수 없습니다. 각 값은 SEL\_TYPE\_KEYBOARD 또는 SEL\_TYPE\_KEEP과 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_NONE | 선택되지 않음. |
| SEL\_TYPE\_CHAR | 스트림 선택 모드. |
| SEL\_TYPE\_LINE | 줄 선택 모드. |
| SEL\_TYPE\_BOX | 세로 선택 모드. |
| SEL\_TYPE\_KEYBOARD | 키보드 선택 모드를 지정합니다. 이 값은 다른 값과 조합할 수 있습니다. |
| SEL\_TYPE\_KEEP | **문자 선택** 또는 **줄 선택**을 다시 선택했을 때처럼, 커서 키가 선택 영역 없이 커서를 이동하는 동안 선택 영역을 유지합니다. 이 값은 다중 선택이 사용 가능한 경우에만 유효하며, SEL\_TYPE\_KEYBOARD도 지정하면 무시됩니다. |

## 반환 값

사용되지 않습니다.

## 예시

다음 예시는 현재 줄을 줄 선택으로 선택합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_LINE | SEL_TYPE_KEYBOARD );
	pt.y++;
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
