# Editor\_DocSetConfigA

把指定文件變更為一個用 ANSI 字串指定的組態。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_CONFIGA](../message/ee_set_configa) 訊息。

```cpp
BOOL Editor_DocSetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`szConfigName`

用 ANSI 字串指定一個組態。

## 返回值

如果指定的組態存在並已被選取，返回值為 TRUE。否則，返回值為 FALSE。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
