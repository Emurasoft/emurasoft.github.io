# Editor\_ToolbarClose

關閉一個自訂工具列。您能直接用該內嵌函式或明確地傳送 [EE\_TOOLBAR\_CLOSE](../message/ee_toolbar_close)
訊息。

```cpp
BOOL Editor_ToolbarClose( HWND hwnd, UINT nCustomRebarID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCustomRebarID`

指定要關閉的工具列。這會是 EE\_TOOLBAR\_OPEN 訊息的返回值。

## 返回值

如果訊息成功並且工具列狀態被改變，返回值是 TRUE。如果訊息不成功或工具列狀態沒有更改，返回值是 FALSE。

## 範例

如需範例，請參閱[自訂工具列 (教學)](../tutorial/toolbar)。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
