# Editor\_CustomBarOpen

開啟自訂列。如果在同一位置已經開啟了其他自訂列，新的自訂列會作為標籤頁加入。如果同一用戶端視窗的自訂列已經開啟，EmEditor 會將其置於最前。您能直接用該內嵌函式或明確地傳送 [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 訊息。

```cpp
UINT Editor_CustomBarOpen( HWND hwnd, CUSTOM_BAR_INFO* pCustomBarInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pCustomBarInfo`

指標至 [CUSTOM\_BAR\_INFO 結構](../structure/custom_bar_info)。

## 返回值

返回值是一個自訂列 ID。這個 ID 是必要的當用 Editor\_CustomBarClose 內嵌函式來關閉該自訂列時。如果訊息不成功，返回值則是零。如果同一用戶端視窗的自訂列已經開啟，則返回該自訂列的 ID。

## 範例

如需範例，請參閱[自訂列 (教學)](../tutorial/custom_bar)。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
