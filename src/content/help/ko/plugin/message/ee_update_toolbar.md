# EE\_UPDATE\_TOOLBAR

도구 모음의 버튼 상태를 업데이트합니다. 이 메시지를 명시적으로 보내거나 [Editor\_UpdateToolbar](../macro/editor_updatetoolbar) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## 매개 변수

`nCmdID`

상태를 조회할 명령의 식별자입니다. [명령 ID](../cmdid/index)를 참조하십시오.

## 반환 값

반환 값은 사용되지 않습니다.
