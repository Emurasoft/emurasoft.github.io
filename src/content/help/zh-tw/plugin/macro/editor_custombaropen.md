# Editor\_CustomBarOpen

開啟自訂顯示條。如果在同一位置已經開啟了其他自訂顯示條，新的自訂顯示條會作為標籤頁加入。如果同一用戶端視窗的自訂顯示條已經開啟，EmEditor 會將其置於最前。您能直接用該內嵌函式或明確地傳送 [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 訊息。

```cpp
UINT Editor_CustomBarOpen( HWND hwnd, CUSTOM_BAR_INFO* pCustomBarInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pCustomBarInfo`

指標至 [CUSTOM\_BAR\_INFO 結構](../structure/custom_bar_info)。

## 返回值

返回值是一個自訂顯示條 ID。這個 ID 是必要的當用 Editor\_CustomBarClose 內嵌函式來關閉該自訂顯示條時。如果訊息不成功，返回值則是零。如果同一用戶端視窗的自訂顯示條已經開啟，則返回該自訂顯示條的 ID。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
