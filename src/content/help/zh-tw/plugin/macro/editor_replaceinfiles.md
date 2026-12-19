# Editor\_ReplaceInFiles

在指定的多個檔案中取代一個 Unicode 字串。您能直接用該內嵌函式或明確地傳送 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 訊息。

```cpp
BOOL Editor_ReplaceInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，此內嵌函式才可用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGrepInfo`

指定一個指標指向 [GREP\_INFO\_EX 結構](../structure/grep_info_ex)。

## 返回值

返回 FALSE 如果使用者終止，或 TRUE 如果沒有終止。

## 支援版本

支援 Version 15.7 或之後的版本。
