# Editor\_ToolbarShow

顯示或隱藏一個自訂工具列。您能直接用該內嵌函式或明確地發送 [EE\_TOOLBAR\_SHOW](../message/ee_toolbar_show)
消息。

```cpp
BOOL Editor_ToolbarShow( HWND hwnd, UINT nCustomRebarID, BOOL bVisible );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nCustomRebarID`

指定要顯示或隱藏的工具列。這會是 EE\_TOOLBAR\_OPEN 消息的返回值。

`bVisible`

指定 TRUE 如果要顯示工具列，或 FALSE，如果要隱藏工具列。

## 返回值

如果消息成功并且工具列狀態被改變，返回值是 TRUE。如果消息不成功或工具列狀態沒有更改，返回值是 FALSE。

## 支持版本

支持 EmEditor 7.00 或之後的版本。
