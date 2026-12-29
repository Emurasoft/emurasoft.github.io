# Editor\_ToolbarShow

사용자 지정 도구 모음을 표시하거나 숨깁니다. 이 인라인 함수를 사용하거나 [EE\_TOOLBAR\_SHOW](../message/ee_toolbar_show) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_ToolbarShow( HWND hwnd, UINT nCustomRebarID, BOOL bVisible );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCustomRebarID`

표시하거나 숨길 도구 모음을 지정합니다. 이 값은 EE\_TOOLBAR\_OPEN 메시지의 반환 값입니다.

`bVisible`

도구 모음을 표시하려면 TRUE를, 숨기려면 FALSE를 지정합니다.

## 반환 값

메시지가 성공하고 도구 모음 상태가 변경되었으면 반환 값은 TRUE입니다. 메시지가 실패하거나 도구 모음 상태가 변경되지 않았으면 반환 값은 FALSE입니다.

## 예시

예시는 [사용자 지정 도구 모음 (튜토리얼)](../tutorial/toolbar)을 참조하십시오.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
