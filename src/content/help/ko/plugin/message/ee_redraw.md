# EE\_REDRAW

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Redraw](../macro/editor_redraw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_REDRAW
wParam = (WPARAM)bRedraw;
lParam = (LPARAM)0;
```

## 매개 변수

`bRedraw`

다시 그리기 상태를 지정합니다. 이 매개 변수가 TRUE이면 변경 후 내용을 다시 그릴 수 있습니다. FALSE이면 변경 후 내용을 다시 그릴 수 없습니다. 다시 그리기가 중지되어 있지 않으면 TRUE는 아무 일도 하지 않습니다. 호출 횟수는 세지 않습니다. TRUE로 한 번 호출하면 그 전에 FALSE로 호출한 것이 모두 종료됩니다.

## 반환 값

반환 값은 사용되지 않습니다.
