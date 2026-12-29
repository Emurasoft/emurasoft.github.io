# Editor\_SetOutlineArray

지정한 여러 줄의 윤곽 수준을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nStartLine`

윤곽 수준 설정을 시작할 논리 줄을 지정합니다. 첫 번째 줄은 0입니다.

`nCount`

줄의 수를 지정합니다.

`pLevelData`

윤곽 수준을 지정하는 BYTE 배열을 지정합니다. 첫 번째 수준은 0이고 최대 수준은 31입니다.

## 반환 값

변경이 없었으면 반환 값은 FALSE입니다. 그렇지 않으면 반환 값은 TRUE입니다. 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열린 문서는 변경되지 않습니다.

EmEditor의 윤곽 모음 또는 윤곽 가이드가 열려 있으면 EmEditor가 직접 수준을 계산하여, 설정한 수준을 바꿉니다.

## 예시

다음 예시는 처음 네 줄의 윤곽 수준을 한 번에 설정합니다. 첫 번째 줄과 세 번째 줄은 축소할 수 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 13 이상에서 지원됩니다.
