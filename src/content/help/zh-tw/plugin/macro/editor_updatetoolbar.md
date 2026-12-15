# Editor\_UpdateToolbar

在工具列中更新一個按鈕的狀態。您能直接用該內嵌函式或明確地發送 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 消息。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nCmdID`

指定按鈕的命令 ID。不論此值為何，EmEditor 都會更新所有工具列按鈕的狀態。

## 返回值

不使用返回值。
