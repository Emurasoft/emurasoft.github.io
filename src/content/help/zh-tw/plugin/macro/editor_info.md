# Editor\_Info

檢索或設定用於 EmEditor 的資訊參數之一的值。您能直接用該內嵌函式或明確地發送
[EE\_INFO](../message/ee_info) 消息。

```cpp
LRESULT Editor_Info( HWND hwnd, WPARAM nCmd, LPARAM lParam );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmd`

指定要檢索或設定的參數。命令清單請參考 [EE\_INFO](../message/ee_info) 消息。

`lParam`

取決於指定的參數。

## 返回值

取決於指定的參數。

## 支援版本

支援 EmEditor 3.00 或之後的版本。
