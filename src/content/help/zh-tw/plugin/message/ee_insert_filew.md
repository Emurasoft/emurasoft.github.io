# EE\_INSERT\_FILEW

在游標處插入指定檔案內容。檔案名用一個 Unicode 字串指定。您能明確地傳送該訊息或用
[Editor\_InsertFileW](../macro/editor_insertfilew) 內嵌函式。

如果選取了文字，檔案的內容會取代選取範圍。

```cpp
EE_INSERT_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 參數

`pLoadFileInfo`

指標指向一個 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 結構。如果該參數為 NULL，EE\_INSERT\_FILEW 會以目前組態的編碼插入檔案。

`szFileName`

指定一個完整路徑檔案名稱。如果指定了一個不存在的檔案，EE\_INSERT\_FILEW 會失敗。

## 返回值

如果檔案不存在，返回值是零。否則，即使 EmEditor 無法讀取檔案，返回值通常也不是零。
