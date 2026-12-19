# Editor\_DocInfoEx

檢索或設定用於 EmEditor 的資訊參數之一的值。您能直接用該內嵌函式或明確地發送
[EE\_INFO\_EX 消息](../message/ee_info_ex)。

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmd`

指定要檢索或設定的參數。命令條目請參考 [EE\_INFO](../message/ee_info) 消息。

`hDoc`

指定目標文件的控制代碼。如果指定 NULL，則目前使用中的文件將成為目標。根據 nCmd，也有可能不使用此參數。

`lParam`

取決於指定的參數。

## 返回值

取決於指定的參數。

## 支援版本

支援 EmEditor Professional v21.8 或之後的版本。
