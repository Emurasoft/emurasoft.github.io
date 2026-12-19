# Editor\_BatchFindInFiles

在指定位置的多個檔案中搜尋多個字串。搜尋檔案清單將顯示在目前的視窗中。如果目前的文件被修改，則會出現一條消息提示，要求將變更儲存到目前的檔案。您能直接用該內嵌函式或明確地發送 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，此內嵌函式才可用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBatchArray`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。

`pBatchGrepInfo`

指定指標指向 [BATCH\_GREP\_INFO 結構](../structure/batch_grep_info)。

## 返回值

如果使用者中止，返回 FALSE，否則返回 TRUE。

## 支援版本

支援 EmEditor Professional 20.0 或之後的版本。
