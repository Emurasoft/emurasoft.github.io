# TOOLBAR\_INFO

用於 [Editor\_ToolbarOpen 內嵌函式](../macro/editor_toolbaropen) ( [EE\_TOOLBAR\_OPEN 訊息](../message/ee_toolbar_open)) 以及與自訂工具列相關的事件中。

```cpp
typedef struct _TOOLBAR_INFO {
	size_t cbSize;
	HWND hwndRebar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	UINT nMask;
	UINT nID;
	UINT nFlags;
	UINT fStyle;
	UINT cxMinChild;
	UINT cyMinChild;
	UINT cx;
	UINT cxIdeal;
	UINT nBand;
	WORD wPlugInCmdID;
} TOOLBAR_INFO;
```

## 成員

`cbSize`

以位元組數表示該資料結構的大小。在傳送 [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 訊息之前，把這個成員設為 sizeof( TOOLBAR\_INFO )。

`hwndRebar`

在 EE\_TOOLBAR\_OPEN 訊息處理常式中建立工具列時，EmEditor 會儲存 rebar 視窗的控制代碼。

`hwndClient`

指定用戶端工具列視窗的控制代碼。

`pszTitle`

指定工具列的標題字串。

`nMask`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| TIM\_REBAR | hwndRebar 參數有效。 |
| TIM\_CLIENT | hwndClient 參數有效。 |
| TIM\_TITLE | pszTitle 參數有效。 |
| TIM\_ID | nID 參數有效。 |
| TIM\_FLAGS | nFlags 參數有效。 |
| TIM\_STYLE | fStyle 參數有效。 |
| TIM\_MINCHILD | cxMinChild 和 cyMinChild 參數有效。 |
| TIM\_CX | cx 參數有效。 |
| TIM\_CXIDEAL | cxIdeal 參數有效。 |
| TIM\_BAND | nBand 參數有效。 |
| TIM\_PLUG\_IN\_CMD\_ID | wPlugInCmdID 參數有效。 |

`nID`

開啟工具列時，EmEditor 會將此欄位設為新工具列的 ID。在事件中，此欄位是工具列的 ID。

`nFlags`

[EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 訊息不使用。在 EVENT\_TOOLBAR\_CLOSED 事件中，這個欄位包含工具列被關閉的原因。

| 值 | 含義 |
| --- | --- |
| 0 | 工具列被使用者關閉。 |
| CLOSED\_FRAME\_WINDOW | 框架視窗被關閉。 |

`fStyle`

指定區段樣式的旗標。包括 RBBS\_HIDDEN 來隱藏工具列。這個參數與 REBARBANDINFO 結構中的 fStyle 參數相同。

`cxMinChild`

用像素表示子視窗的最小寬度。這個參數與 REBARBANDINFO 結構中的 cxMinChild 參數相同。

`cyMinChild`

用像素表示子視窗的最小高度。這個參數與 REBARBANDINFO 結構中的 cyMinChild 參數相同。

`cx`

用像素表示區段長度。這個參數與 REBARBANDINFO 結構中的 cx 參數相同。

`cxIdeal`

用像素表示理想的區段寬度。這個參數與 REBARBANDINFO 結構中的 cxIdeal 參數相同。

`nBand`

區段插入位置的索引，從零開始。如果您把這個參數設為 -1，rebar 控制項會將新的區段新增到最後的位置。在 26.5.3 和更早的版本中，如果索引大於或等於區段的數目，則會插入到最後一個區段之前。

`wPlugInCmdID`

該外掛程式的命令 ID。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
