# CUSTOM\_BAR\_CLOSE\_INFO

用于 EVENT\_CUSTOM\_BAR\_CLOSING 和 EVENT\_CUSTOM\_BAR\_CLOSED [事件](../event/index)。

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## 成员

`nID`

\[in\] 自定义分栏 ID。

`iPos`

\[in\] 自定义分栏在即将关闭之前的位置。

| 值 | 含义 |
| --- | --- |
| 0 | 窗口的左边。 |
| 1 | 窗口的顶部。 |
| 2 | 窗口的右边。 |
| 3 | 窗口的底部。 |

`dwFlags`

\[in\] 自定义分栏被关闭的原因。

| 值 | 含义 |
| --- | --- |
| 0 | 自定义分栏被用户或 EE\_CUSTOM\_BAR\_CLOSE 消息关闭。 |
| CLOSED\_FRAME\_WINDOW | 框架窗口被关闭。 |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | 当前版本不使用此值，因为可以在同一位置打开多个自定义分栏。 |

## 版本

支持 EmEditor 6.00 或之后的版本。
