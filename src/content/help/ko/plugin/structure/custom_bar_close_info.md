# CUSTOM\_BAR\_CLOSE\_INFO

EVENT\_CUSTOM\_BAR\_CLOSING 및 EVENT\_CUSTOM\_BAR\_CLOSED [이벤트](../event/index)에서 사용됩니다.

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## 멤버

`nID`

\[in\] 사용자 지정 모음 ID입니다.

`iPos`

\[in\] 닫히기 직전의 사용자 지정 모음 위치입니다.

| 값 | 의미 |
| --- | --- |
| 0 | 창의 왼쪽. |
| 1 | 창의 위쪽. |
| 2 | 창의 오른쪽. |
| 3 | 창의 아래쪽. |

`dwFlags`

\[in\] 사용자 지정 모음이 닫힌 이유입니다.

| 값 | 의미 |
| --- | --- |
| 0 | 사용자가 사용자 지정 모음을 닫았거나, EE\_CUSTOM\_BAR\_CLOSE 메시지로 닫혔습니다. |
| CLOSED\_FRAME\_WINDOW | 프레임 창이 닫히고 있습니다. |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | 같은 위치에 여러 사용자 지정 모음을 열 수 있으므로 현재 버전에서는 이 값을 사용하지 않습니다. |

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
