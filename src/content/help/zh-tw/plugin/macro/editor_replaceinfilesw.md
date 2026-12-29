# Editor\_ReplaceInFilesW

在指定位置的多個檔案中取代一個 Unicode 字串。您能直接用該內嵌函式或明確地傳送
[EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 訊息。此內嵌函式已過時。較新的外掛程式應改用 [Editor\_ReplaceInFiles](editor_replaceinfiles) 內嵌函式。

```cpp
BOOL Editor_ReplaceInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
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
