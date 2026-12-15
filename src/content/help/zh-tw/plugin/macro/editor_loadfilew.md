# Editor\_LoadFileW

把一個指定檔案載入到 EmEditor 中。檔案名稱由一個 Unicode 字串指定。您能直接用該內嵌函式或明確地發送
[EE\_LOAD\_FILEW](../message/ee_load_filew) 消息。

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* pLoadFileInfo, LPCWSTR szFileName
);
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`pLoadFileInfo`

指標至一個 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 結構。使用 LOAD\_FILE\_INFO\_EX\_V2 可以指定初始游標位置。如果該參數為空 (NULL)，Editor\_LoadFileW 會通過屬性中預設的方式打開一個檔案。

`szFileName`

指定一個完整路徑檔案名稱。如果指定了一個不存在的檔案，Editor\_LoadFileW 會失敗。

## 返回值

如果命令被啟用，返回值就不是零。如果命令沒有被啟用，返回值是零。
