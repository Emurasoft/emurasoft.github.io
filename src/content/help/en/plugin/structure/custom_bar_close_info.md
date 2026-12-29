# CUSTOM\_BAR\_CLOSE\_INFO

Used by the EVENT\_CUSTOM\_BAR\_CLOSING and EVENT\_CUSTOM\_BAR\_CLOSED [events](../event/index).

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## Members

`nID`

\[in\] The custom bar ID.

`iPos`

\[in\] The position of the custom bar immediately before it is closed.

| Value | Meaning |
| --- | --- |
| 0 | The left side of the window. |
| 1 | The top of the window. |
| 2 | The right side of the window. |
| 3 | The bottom of the window. |

`dwFlags`

\[in\] The reason that the custom bar is closed.

| Value | Meaning |
| --- | --- |
| 0 | The custom bar is closed by a user, or by the EE\_CUSTOM\_BAR\_CLOSE message. |
| CLOSED\_FRAME\_WINDOW | The frame window is being closed. |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | The current version does not use this value, because several custom bars can be open at the same position. |

## Version

Supported on EmEditor Professional Version 6.00 or later.
