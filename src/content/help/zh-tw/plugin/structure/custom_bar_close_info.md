# CUSTOM\_BAR\_CLOSE\_INFO

用於 EVENT\_CUSTOM\_BAR\_CLOSING 和 EVENT\_CUSTOM\_BAR\_CLOSED [事件](../event/index)。

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## 成員

`nID`

\[in\] 自訂列 ID。

`iPos`

\[in\] 在關閉自訂列之前的位置。

| 值 | 含義 |
| --- | --- |
| 0 | 視窗的左邊。 |
| 1 | 視窗的頂部。 |
| 2 | 視窗的右邊。 |
| 3 | 視窗的底部。 |

`dwFlags`

\[in\] 自訂列被關閉的原因。

| 值 | 含義 |
| --- | --- |
| 0 | 自訂列被使用者或 EE\_CUSTOM\_BAR\_CLOSE 訊息關閉。 |
| CLOSED\_FRAME\_WINDOW | 框架視窗被關閉。 |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | 目前的版本不使用此值，因為同一個位置可以開啟多個自訂列。 |

## 支援版本

支援 EmEditor 6.00 或之後的版本。
