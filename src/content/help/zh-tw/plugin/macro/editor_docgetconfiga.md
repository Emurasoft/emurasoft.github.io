# Editor\_DocGetConfigA

用一個 ANSI 字串檢索選取的組態名稱。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CONFIGA](../message/ee_get_configa) 訊息。

```cpp
void Editor_DocGetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 位元組。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
