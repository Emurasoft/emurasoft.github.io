# CUSTOM\_BAR\_CLOSE\_INFO

用於 [EVENT\_CUSTOM\_BAR\_CLOSED 事件](../event/index)。

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## 成員

`nID`

\[in\] 自訂顯示條 ID。

`iPos`

\[in\] 在關閉自訂顯示條之前的位置。

| 值 | 含義 |
| --- | --- |
| 0 | 視窗的左邊。 |
| 1 | 視窗的頂部。 |
| 2 | 視窗的右邊。 |
| 3 | 視窗的底部。 |

`dwFlags`

\[out\] 自訂顯示條被關閉的原因。

| 值 | 含義 |
| --- | --- |
| 0 | 自訂顯示條被使用者關閉。 |
| CLOSED\_FRAME\_WINDOW | 框架視窗被關閉。 |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | 自訂顯示條被關閉因為另一個自訂顯示條被打開。 |

## 支援版本

支援 EmEditor 6.00 或之後的版本。
