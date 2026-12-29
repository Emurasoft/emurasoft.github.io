# EE\_SET\_STATUSA

상태 표시줄에 ANSI 메시지를 표시합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetStatusA](../macro/editor_setstatusa) 인라인 함수를 사용할 수 있습니다.

상태 표시줄이 숨겨져 있으면 아무 일도 일어나지 않습니다.

```cpp
EE_SET_STATUSA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szStatus;
```

## 매개 변수

`szStatus`

상태 표시줄에 표시할 메시지 텍스트를 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
