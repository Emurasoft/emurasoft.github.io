# EE\_REDRAW

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Redraw](../macro/editor_redraw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_REDRAW
wParam = (WPARAM)bRedraw;
lParam = (LPARAM)0;
```

## 매개 변수

`bRedraw`

다시 그리기 상태를 지정합니다. 이 매개 변수가 TRUE이면 변경 후 내용을 다시 그릴 수 있습니다. FALSE이면 변경 후 내용을 다시 그릴 수 없습니다.

## 반환 값

반환 값은 사용되지 않습니다.
