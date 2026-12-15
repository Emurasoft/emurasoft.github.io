# Editor\_LoadConfigW

重新載入由一個 Unicode 字串指定名稱的組態。您能直接用該內嵌函式或明確地發送 [EE\_LOAD\_CONFIGW](../message/ee_load_configw) 消息。

```cpp
BOOL Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

指定要重新載入的組態名稱。

## 返回值

如果指定的組態存在，返回值為 TRUE。否則，返回值為 FALSE。
