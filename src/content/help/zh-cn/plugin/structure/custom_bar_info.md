# CUSTOM\_BAR\_INFO

用于 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 内联函数 ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 消息) 中。

```cpp
typedef struct _CUSTOM_BAR_INFO {
	size_t cbSize;
	HWND hwndCustomBar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	int iPos;
} CUSTOM_BAR_INFO;
```

## 成员

`cbSize`

\[in\] 以字节为单位的数据结构大小。在发送 EE\_CUSTOM\_BAR\_OPEN 消息之前，把这个成员设为 sizeof( CUSTOM\_BAR\_INFO )。

`hwndCustomBar`

\[out\] 当 EE\_CUSTOM\_BAR\_OPEN 消息成功时，自定义分栏窗口的句柄会被储存。如果同一个客户端窗口的自定义分栏已经打开，则不会储存。

`hwndClient`

\[in\] 到客户端窗口上的句柄。

`pszTitle`

\[in\] 用于自定义分栏标题的字符串。

`iPos`

\[in\] 自定义分栏的起始位置。

| 值 | 含义 |
| --- | --- |
| CUSTOM\_BAR\_LEFT (0) | 窗口的左边。 |
| CUSTOM\_BAR\_TOP (1) | 窗口的顶部。 |
| CUSTOM\_BAR\_RIGHT (2) | 窗口的右边。 |
| CUSTOM\_BAR\_BOTTOM (3) | 窗口的底部。 |

## 版本

支持 EmEditor 6.00 或之后的版本。
