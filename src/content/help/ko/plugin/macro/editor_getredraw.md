# Editor\_GetRedraw

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 하는 플래그를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_REDRAW](../message/ee_get_redraw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

변경 내용이 다시 그려지면 반환 값은 TRUE입니다. 변경 내용이 다시 그려지지 않으면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
