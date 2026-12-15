# EE\_GET\_REDRAW

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 하는 플래그를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetRedraw 인라인 함수](../macro/editor_getredraw)를 사용할 수 있습니다.

```cpp
EE_GET_REDRAW
wParam = (WPARAM) 0;
lParam = (LPARAM) 0;
```

## 매개 변수

없음.

## 반환 값

현재 플래그가 EmEditor의 변경 내용을 다시 그리도록 허용하면 TRUE를 반환합니다. 현재 플래그가 EmEditor의 변경 내용을 다시 그리지 않도록 하면 FALSE를 반환합니다.

## 버전

버전 5.00 이상에서 지원됩니다.
