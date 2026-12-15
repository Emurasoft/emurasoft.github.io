# Editor\_FindInFiles

在指定的多個檔案中搜尋一個 Unicode 字串。被搜尋的檔案清單會顯示在目前的視窗中。如果目前的文檔被更改了，會出現一條即時消息詢問您是否要儲存變更到目前的檔案中。您能直接用該內嵌函式或明確地發送
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

```cpp
BOOL Editor_FindInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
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
