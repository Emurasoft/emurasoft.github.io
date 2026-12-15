# Editor\_SaveTemp

儲存臨時文字。您能直接用該內嵌函式或明確地發送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nEditID`

指定您想要保持的臨時文字的 ID。

## 返回值

如果找到臨時文字，返回值是臨時文字的 ID (`nEditID`)。否則，返回值是零。

## 支持版本

支持 EmEditor 9.00 或之後的版本。
