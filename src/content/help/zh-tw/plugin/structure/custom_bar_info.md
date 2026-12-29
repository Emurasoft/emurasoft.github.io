# CUSTOM\_BAR\_INFO

用於 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 內嵌函式 ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 訊息) 中。

```cpp
typedef struct _CUSTOM_BAR_INFO {
	size_t cbSize;
	HWND hwndCustomBar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	int iPos;
} CUSTOM_BAR_INFO;
```

## 成員

`cbSize`

\[in\] 以位元組為單位的資料結構大小。在傳送 EE\_CUSTOM\_BAR\_OPEN 訊息之前，把這個成員設為 sizeof( CUSTOM\_BAR\_INFO )。

`hwndCustomBar`

\[out\] 當 EE\_CUSTOM\_BAR\_OPEN 訊息成功時，到自訂列視窗上的控制代碼會被儲存。如果同一個用戶端視窗的自訂列已經開啟，則不會儲存。

`hwndClient`

\[in\] 到用戶端視窗上的控制代碼。

`pszTitle`

\[in\] 用於自訂列標題的字串。

`iPos`

\[in\] 自訂列的起始位置。

| 值 | 含義 |
| --- | --- |
| CUSTOM\_BAR\_LEFT (0) | 視窗的左邊。 |
| CUSTOM\_BAR\_TOP (1) | 視窗的頂部。 |
| CUSTOM\_BAR\_RIGHT (2) | 視窗的右邊。 |
| CUSTOM\_BAR\_BOTTOM (3) | 視窗的底部。 |

## 支援版本

支援 EmEditor 6.00 或之後的版本。
