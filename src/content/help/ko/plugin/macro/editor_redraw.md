# Editor\_Redraw

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. 이 인라인 함수를 사용하거나 [EE\_REDRAW](../message/ee_redraw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bRedraw`

다시 그리기 상태를 지정합니다. 이 매개 변수가 TRUE이면 변경 후 내용을 다시 그릴 수 있습니다. FALSE이면 변경 후 내용을 다시 그릴 수 없습니다.

## 반환 값

반환 값은 사용되지 않습니다.
