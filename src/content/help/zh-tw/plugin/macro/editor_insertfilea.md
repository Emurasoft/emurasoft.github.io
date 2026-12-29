# Editor\_InsertFileA

在游標處插入指定檔案內容。檔案名用一個 ANSI 字串指定。您能直接用該內嵌函式或明確地傳送
[EE\_INSERT\_FILEA 訊息](../message/ee_insert_filea)。

如果選取了文字，檔案的內容會取代選取範圍。

```cpp
BOOL Editor_InsertFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR
szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`plfi`

指標指向一個 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 結構。如果該參數為 NULL，Editor\_InsertFileA 會以目前組態的編碼插入檔案。

`szFileName`

指定一個完整路徑的檔案名稱。如果指定了一個不存在的檔案，Editor\_InsertFileA 會失敗。

## 返回值

如果檔案不存在，返回值是零。否則，即使 EmEditor 無法讀取檔案，返回值通常也不是零。
