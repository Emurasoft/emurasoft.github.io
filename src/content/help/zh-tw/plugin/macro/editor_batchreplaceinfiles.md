# Editor\_BatchReplaceInFiles

在指定位置取代多個檔案中的多個字串。您能直接用該內嵌函式或明確地發送 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 消息。

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，此內嵌函式才可用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBatchArray`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。

`pGrepInfo`

指定指標指向 [BATCH\_GREP\_INFO 結構](../structure/batch_grep_info)。

## 返回值

如果使用者中止，返回 FALSE，否則返回 TRUE。

## 支援版本

支援 EmEditor Professional 20.0 或之後的版本。
