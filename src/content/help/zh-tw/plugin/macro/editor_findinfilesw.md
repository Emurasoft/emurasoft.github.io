# Editor\_FindInFilesW

在指定路徑的多個檔案中搜尋一個 Unicode 字串。被搜尋的檔案清單會顯示在目前的視窗內。如果目前的文件被修改，EmEditor 會顯示是否將更改儲存到目前的檔案的提示訊息方塊。此內嵌函式已過時。較新的外掛程式應改用 [Editor\_FindInFiles](editor_findinfiles) 內嵌函式。您能直接用該內嵌函式或明確地傳送
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 訊息。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，目前的文件不會變更。

```cpp
BOOL Editor_FindInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGrepInfo`

指定一個指標指向 [GREP\_INFOW 結構](../structure/grep_infow)。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
