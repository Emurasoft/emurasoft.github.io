# EE\_TOOLBAR\_SHOW

사용자 지정 도구 모음을 표시하거나 숨깁니다. 이 메시지를 명시적으로 보내거나 [Editor\_ToolbarShow](../macro/editor_toolbarshow) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_TOOLBAR_SHOW
(UINT)wParam = nToolbarID
(BOOL)lParam = bVisible
```

## 매개 변수

`nToolbarID`

표시하거나 숨길 도구 모음을 지정합니다. 이 값은 EE\_TOOLBAR\_OPEN 메시지의 반환 값입니다.

`bVisible`

도구 모음을 표시하려면 TRUE를, 숨기려면 FALSE를 지정합니다.

## 반환 값

메시지가 성공하고 도구 모음 상태가 변경되었으면 반환 값은 TRUE입니다. 메시지가 실패하거나 도구 모음 상태가 변경되지 않았으면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
