# Editor\_DocInfo

檢索或設置用於 EmEditor 的信息參數之一的值。您能直接用該內嵌函式或明確地發送
[EE\_INFO](../message/ee_info) 消息。

```cpp
LRESULT Editor_DocInfo( HWND hwnd, int iDoc, WPARAM nCmd, LPARAM lParam );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nCmd`

指定要檢索或設置的參數。命令清單請參考 [EE\_INFO](../message/ee_info) 消息。

`iDoc`

指定從零開始的目標文檔的索引。如果指定值為 -1，目前的活動文檔會被設為目標文檔。

`lParam`

取決于指定的參數。

## 返回值

取決于指定的參數。

## 支持版本

支持 EmEditor 5.00 或之後的版本。
