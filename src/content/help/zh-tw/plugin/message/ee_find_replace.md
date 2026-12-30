# EE\_FIND\_REPLACE

搜尋或取代一個字串。您能明確地傳送該訊息或用 [Editor\_FindReplace](../macro/editor_findreplace) 或 [Editor\_BatchFindReplace](../macro/editor_batchfindreplace) 內嵌函式。

```cpp
EE_FIND_REPLACE
wParam = (WPARAM) (BATCH_INFO*) pBatchInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pFindReplaceInfo;
```

## 參數

`pBatchInfo`

指標指向 [BATCH\_INFO 結構](../structure/batch_info)。如果沒有指定批次搜尋，此參數可以是 NULL。

`pFindReplaceInfo`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info)。如果 pBatchInfo 不是 NULL，此參數能指定 FIND\_REPLACE\_INFO 結構的陣列。

## 返回值

如果找到搜尋字串，返回 S\_OK。如果找不到則返回 S\_FALSE。但是，如果指定了 FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK 或 FLAG\_FIND\_EXTRACT，即使找不到字串也會返回 S\_OK。此時請檢查符合項目的數目。如果發生錯誤，返回值是負數。如果一個使用者取消搜尋，負數值包含 E\_ABORT，如果發生嚴重錯誤，返回 E\_FAIL。如果結構的 `cbSize` 成員無效，或者指定了批次取代而沒有指定 FLAG\_REPLACE\_ALL，也會返回 E\_FAIL。如果指定的旗標不能一起使用，則返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SELECT\_ALL 但多重選取已停用，也會返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SEL\_ONLY 但沒有選取任何內容，會返回 E\_NO\_SELECTION。在快速檢視模式中，如果指定了取代字串，除非已啟用編輯，否則返回值為 E\_NOTIMPL。如果指定了 FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY 或 FLAG\_FIND\_LINK\_FILE，也會返回 E\_NOTIMPL。

## 版本

支援 Version 15.7 或之後的版本。
