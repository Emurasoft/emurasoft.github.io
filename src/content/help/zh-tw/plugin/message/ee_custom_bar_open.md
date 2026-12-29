# EE\_CUSTOM\_BAR\_OPEN

開啟自訂列。如果在同一位置已經開啟了其他自訂列，新的自訂列會作為標籤頁加入。如果同一用戶端視窗的自訂列已經開啟，EmEditor 會將其置於最前。您能明確地傳送該訊息或用 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 內嵌函式。

```cpp
EE_CUSTOM_BAR_OPEN
wParam = 0;
lParam = (LPARAM) (CUSTOM_BAR_INFO*) pCustomBarInfo;
```

## 參數

`pCustomBarInfo`

指標指向 [CUSTOM\_BAR\_INFO 結構](../structure/custom_bar_info)。

## 返回值

返回值是一個自訂列 ID。這個 ID 是必要的當用 EE\_CUSTOM\_BAR\_CLOSE 訊息來關閉該自訂列時。如果訊息不成功，返回值則是零。如果同一用戶端視窗的自訂列已經開啟，則返回該自訂列的 ID。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
