# Editor\_InsertFileW

在游標處插入指定檔案內容。檔案名用一個 Unicode 字串指定。您能直接用該內嵌函式或明確地傳送
[EE\_INSERT\_FILEW 訊息](../message/ee_insert_filew)。

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`plfi`

指標至一個 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 結構。如果該參數為空，Editor\_InsertFileW 會以目前組態的編碼插入檔案。

`szFileName`

指定一個完整路徑的檔案名稱。如果指定了一個不存在的檔案，Editor\_InsertFileW 會失敗。

## 返回值

如果命令成功，返回值就不是零。如果命令不成功，返回值是零。
