# Editor\_CloseTemp

關閉臨時文字。您能直接用該內嵌函式或明確地發送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nEditID`

指定您想要關閉的臨時文字 ID。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
