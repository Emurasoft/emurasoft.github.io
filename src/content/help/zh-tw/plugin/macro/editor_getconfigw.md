# Editor\_GetConfigW

檢索所選取的組態名稱為 Unicode 字串。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 訊息。

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 所標示的字元數。

## 返回值

不使用返回值。
