# EE\_FIND\_IN\_FILESW

在指定路徑的多個檔案中搜尋一個 Unicode 字串。被搜尋的檔案清單會顯示在目前視窗內。如果目前文件被修改，EmEditor 會顯示是否將更改儲存到目前檔案的提示訊息框。您能明確地傳送該訊息或用
[Editor\_FindInFiles](../macro/editor_findinfiles)、[Editor\_FindInFilesW](../macro/editor_findinfilesw) 或 [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) 內嵌函式。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，目前的文件不會變更。

```cpp
EE_FIND_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

或

```cpp
EE_FIND_IN_FILESW
wParam = (WPARAM) (BATCH_GREP_INFO*) pBatchGrepInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pBatchArray;
```

## 參數

`pGrepInfo`

如果未指定批次搜尋，則此參數指定指標指向 [GREP\_INFO\_EX 結構](../structure/grep_info_ex) 或 [GREP\_INFOW 結構](../structure/grep_infow)。較新的外掛程式應使用 [GREP\_INFO\_EX 結構](../structure/grep_info_ex)。

`pBatchGrepInfo`

如果指定了批次搜尋，則此參數指定指標指向 [BATCH\_GREP\_INFO 結構](../structure/batch_grep_info)。

`pBatchArray`

如果指定了批次搜尋，則此參數指定指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
