# Editor\_SetConfigW

變更為一個用 Unicode 字串指定的組態。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_CONFIGW](../message/ee_set_configw) 訊息。

```cpp
BOOL Editor_SetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

用 Unicode 字串指定一個組態。

## 返回值

如果指定的組態存在並已被選取，返回值為 TRUE。否則，返回值為 FALSE。

## 支援版本

支援 EmEditor Professional 3.00 或之後的版本。
