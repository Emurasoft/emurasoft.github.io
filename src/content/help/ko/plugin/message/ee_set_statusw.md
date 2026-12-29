# EE\_SET\_STATUSW

상태 표시줄에 유니코드 메시지를 표시합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetStatusW](../macro/editor_setstatusw) 인라인 함수를 사용할 수 있습니다.

상태 표시줄이 숨겨져 있으면 아무 일도 일어나지 않습니다.

```cpp
EE_SET_STATUSW
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szStatus;
```

## 매개 변수

`szStatus`

상태 표시줄에 표시할 메시지 텍스트를 지정합니다.

`nFlags`

STATUS\_FLAG\_NONE, STATUS\_FLAG\_MESSAGE, STATUS\_FLAG\_WARNING, STATUS\_FLAG\_ERROR 중 하나를 지정합니다. STATUS\_FLAG\_ERASE\_SHORTLY와 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| STATUS\_FLAG\_NONE | 일반 색으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_MESSAGE | 기본 강조 색으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_WARNING | 노란색 배경으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_ERROR | 빨간색 배경으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_ERASE\_SHORTLY | 메시지를 약 1초 동안 표시한 후 지웁니다. 버전 22.1.3 이상에서 지원됩니다. |

## 반환 값

반환 값은 사용되지 않습니다.
