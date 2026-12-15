# EE\_LOAD\_FILEW

把一個指定檔案載入到 EmEditor 中。檔案名稱由一個 Unicode 字符串指定。您能明確地發送該消息或用
[Editor\_LoadFileW](../macro/editor_loadfilew) 內嵌函式。

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 參數

`pLoadFileInfo`

指針指向一個 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 結構。LOAD\_FILE\_INFO\_EX\_V2 還會指定初始的光標位置。如果該參數為空 (NULL)，EE\_LOAD\_FILEW 會通過屬性中預設的方式打開一個檔案。`cbSize` 成員必須至少為 sizeof(LOAD\_FILE\_INFO\_EX)；如果較小，則不會打開檔案，返回值為零。

`szFileName`

指定一個完整路徑檔案名稱。如果指定了一個不存在的檔案，EE\_LOAD\_FILEW 會失敗。

## 返回值

如果檔案成功打開，返回值就不是零。如果無法打開檔案，返回值是零。
