# Editor\_QueryStatus

명령이 사용 가능한지 여부와 선택(체크)된 상태인지 여부 등 명령의 상태를 조회합니다. 이 인라인 함수를 사용하거나 [EE\_QUERY\_STATUS](../message/ee_query_status) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_QueryStatus( HWND hwnd, UINT nCmdID, BOOL* pbChecked );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmdID`

상태를 조회할 명령의 식별자입니다. [명령 ID](../cmdid/index)를 참조하십시오.

`pbChecked`

체크 상태를 받을 변수에 대한 포인터입니다(TRUE는 명령이 선택되었음을, FALSE는 선택되지 않았음을 나타냅니다). 이 매개 변수는 NULL일 수 없습니다. NULL이면 반환 값은 0입니다.

## 반환 값

명령을 사용할 수 있으면 반환 값은 0이 아닌 값입니다. 명령을 사용할 수 없으면 반환 값은 0입니다.

## 예시

다음 예시는 **편집 기호**가 꺼져 있으면 켭니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
