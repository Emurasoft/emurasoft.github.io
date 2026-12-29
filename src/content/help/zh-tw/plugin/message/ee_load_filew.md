# EE\_LOAD\_FILEW

把一個指定檔案載入到 EmEditor 中。檔案名稱由一個 Unicode 字串指定。您能明確地傳送該訊息或用
[Editor\_LoadFileW](../macro/editor_loadfilew) 內嵌函式。

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 參數

`pLoadFileInfo`

指標指向一個 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 結構。LOAD\_FILE\_INFO\_EX\_V2 還會指定初始的游標位置。如果該參數為空 (NULL)，EE\_LOAD\_FILEW 會使用組態的設定，而且該檔案會取代使用中的文件。`cbSize` 成員必須至少為 sizeof(LOAD\_FILE\_INFO\_EX)；如果較小，則不會開啟檔案，返回值為零。

`szFileName`

指定一個完整路徑檔案名稱。如果檔案不存在，EmEditor 會以此名稱建立一個空的檔案。如果 `pLoadFileInfo` 不是 NULL，EmEditor 會先詢問使用者，如果使用者取消，EE\_LOAD\_FILEW 會失敗。如果您不希望如此，請先檢查檔案是否存在。

## 返回值

如果檔案成功開啟，返回值就不是零。如果無法開啟檔案，返回值是零。

如果 `pLoadFileInfo` 為 NULL，而且檔案已經開啟，EmEditor 會啟用其文件，但返回值是零。
