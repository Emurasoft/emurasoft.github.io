# Editor\_LoadConfigW

重新載入由一個 Unicode 字串指定名稱的組態。您能直接用該內嵌函式或明確地發送 [EE\_LOAD\_CONFIGW](../message/ee_load_configw) 消息。

```cpp
Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## 參數

_hwnd_

指定 EmEditor 視圖或框架的視窗控制代碼。

_szConfigName_

指定要重新載入的組態名稱。

## 返回值

不使用返回值。
