# Editor\_LoadFileA

把一個指定檔案載入到 EmEditor 中。檔案名稱由一個 ANSI 字串指定。您能直接用該內嵌函式或明確地傳送
[EE\_LOAD\_FILEA](../message/ee_load_filea) 訊息。

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`plfi`

指標指向一個 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 結構。如果該參數為空 (NULL)，Editor\_LoadFileA 會使用組態的設定，而且該檔案會取代使用中的文件。

`szFileName`

以位元組字串指定一個完整路徑檔案名稱。如果檔案不存在，EmEditor 會以此名稱建立一個空的檔案。如果 `plfi` 不是 NULL，EmEditor 會先詢問使用者，如果使用者取消，Editor\_LoadFileA 會失敗。如果您不希望如此，請先檢查檔案是否存在。

## 返回值

如果檔案成功開啟，返回值就不是零。如果無法開啟檔案，返回值是零。

如果 `plfi` 為 NULL，而且檔案已經開啟，EmEditor 會啟用其文件，但返回值是零。
