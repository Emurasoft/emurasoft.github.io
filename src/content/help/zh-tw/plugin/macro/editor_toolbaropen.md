# Editor\_ToolbarOpen

開啟自訂工具列。您能直接用該內嵌函式或明確地傳送 [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open)
訊息。

```cpp
UINT Editor_ToolbarOpen( HWND hwnd, TOOLBAR_INFO* pToolbarInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pToolbarInfo`

指標指向 [TOOLBAR\_INFO](../structure/toolbar_info) 結構。

## 返回值

返回值是一個自訂工具列 ID。如果訊息失敗，返回值為零。

## 範例

如需範例，請參閱[自訂工具列 (教學)](../tutorial/toolbar)。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
