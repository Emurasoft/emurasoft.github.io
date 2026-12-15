# Editor\_DocGetConfigW

為指定的文檔檢索選取的組態名稱並把它作為一個 Unicode 字串。您能直接用該內嵌函式或明確地發送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 消息。

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文檔的索引。如果指定值為 -1，目前的使用中的文檔會被設為目標文檔。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 個字元。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
